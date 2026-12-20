import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "~/server/db";
import { verifyWebhookPaymentAmount } from "~/server/domain/billing";
import { finalizePaidInvoiceAndProvision } from "~/server/domain/provisioning";

const PaymentWebhookSchema = z.object({
  provider: z.enum(["NPD_MANUAL_SBP", "NPD_B2B_INVOICE", "YUKASSA_SBP", "IP_B2B_EDO"]),
  externalEventId: z.string().min(1).max(128),
  eventType: z.string().min(1),
  invoiceNumber: z.string().min(1),
  paidAmountRub: z.number().int().nonnegative(),
  moyNalogReceipt: z.string().optional(),
  edoDocumentId: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.PAYMENT_WEBHOOK_SECRET ?? "";
  const providedSecret = request.headers.get("x-webhook-secret") ?? "";

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized webhook" }, { status: 401 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = PaymentWebhookSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload", details: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  const existingEvent = await db.webhookEventLog.findUnique({
    where: {
      provider_externalEventId: {
        provider: data.provider,
        externalEventId: data.externalEventId,
      },
    },
  });

  if (existingEvent) {
    return NextResponse.json({ ok: true, status: "IGNORED_DUPLICATE" }, { status: 200 });
  }

  const invoice = await db.billingInvoice.findUnique({
    where: { invoiceNumber: data.invoiceNumber },
  });

  if (!invoice) {
    await db.webhookEventLog.create({
      data: {
        provider: data.provider,
        externalEventId: data.externalEventId,
        eventType: data.eventType,
        payloadJson: rawBody as any,
        status: "FAILED",
        errorMessage: `Invoice not found: ${data.invoiceNumber}`,
      },
    });
    return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
  }

  const amountCheck = verifyWebhookPaymentAmount({
    expectedAmountRub: invoice.amountRub,
    receivedAmountRub: data.paidAmountRub,
  });

  if (!amountCheck.valid) {
    await db.$transaction([
      db.webhookEventLog.create({
        data: {
          provider: data.provider,
          externalEventId: data.externalEventId,
          eventType: data.eventType,
          payloadJson: rawBody as any,
          status: "FAILED",
          errorMessage: `Underpayment: shortfall ${amountCheck.shortfallRub} RUB`,
        },
      }),
      db.actionQueueItem.create({
        data: {
          type: "PROVISIONING_FAILED",
          priority: 1,
          title: `Недоплата по счёту ${invoice.invoiceNumber}: не хватает ${amountCheck.shortfallRub} ₽`,
          detailsJson: {
            invoiceId: invoice.id,
            expected: invoice.amountRub,
            received: data.paidAmountRub,
          },
          entityRef: invoice.id,
        },
      }),
    ]);

    return NextResponse.json({ ok: false, status: "UNDERPAYMENT_FLAGGED" }, { status: 200 });
  }

  await db.$transaction([
    db.webhookEventLog.create({
      data: {
        provider: data.provider,
        externalEventId: data.externalEventId,
        eventType: data.eventType,
        payloadJson: rawBody as any,
        status: "PROCESSED",
      },
    }),
    db.paymentTransaction.create({
      data: {
        invoiceId: invoice.id,
        provider: data.provider,
        externalEventId: data.externalEventId,
        amountRub: data.paidAmountRub,
        status: "SUCCEEDED",
        rawWebhookJson: rawBody as any,
      },
    }),
    db.billingInvoice.update({
      where: { id: invoice.id },
      data: {
        ...(data.moyNalogReceipt ? { moyNalogReceipt: data.moyNalogReceipt } : {}),
        ...(data.edoDocumentId ? { edoDocumentId: data.edoDocumentId } : {}),
      },
    }),
  ]);

  const provOutcome = await finalizePaidInvoiceAndProvision(db, {
    invoiceId: invoice.id,
  });

  return NextResponse.json({ ok: true, outcome: provOutcome }, { status: 200 });
}
