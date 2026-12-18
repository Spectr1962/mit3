import { db } from "~/server/db";
import { writeLog } from "~/core/observability/logger";

const retryDelaysMs = [60_000, 5 * 60_000, 15 * 60_000, 60 * 60_000] as const;
const processingLeaseMs = 5 * 60_000;

export async function processOutboxBatch(limit = 25): Promise<number> {
  await db.leadOutbox.updateMany({
    where: { status: "PROCESSING", availableAt: { lte: new Date() } },
    data: { status: "PENDING" },
  });

  const pending = await db.leadOutbox.findMany({
    where: {
      status: "PENDING",
      availableAt: { lte: new Date() },
    },
    orderBy: { createdAt: "asc" },
    take: limit,
    select: { id: true },
  });

  let processed = 0;
  for (const item of pending) {
    const claimed = await db.leadOutbox.updateMany({
      where: { id: item.id, status: "PENDING", availableAt: { lte: new Date() } },
      data: {
        status: "PROCESSING",
        attempts: { increment: 1 },
        availableAt: new Date(Date.now() + processingLeaseMs),
      },
    });
    if (claimed.count !== 1) continue;

    let attempts = 1;
    try {
      const current = await db.leadOutbox.findUnique({
        where: { id: item.id },
        select: { leadId: true, attempts: true },
      });
      if (!current) throw new Error("Claimed outbox item was not found");
      attempts = current.attempts;
      await sendSafeLeadAlert(current.leadId);
      await db.leadOutbox.update({
        where: { id: item.id },
        data: { status: "SENT", processedAt: new Date(), lastError: null },
      });
      processed += 1;
    } catch (error) {
      const deadLetter = attempts >= 5;
      await db.leadOutbox.update({
        where: { id: item.id },
        data: {
          status: deadLetter ? "DEAD_LETTER" : "PENDING",
          availableAt: new Date(Date.now() + retryDelaysMs[Math.min(attempts - 1, retryDelaysMs.length - 1)]!),
          lastError: "notification_delivery_failed",
        },
      });
      writeLog("error", "Lead outbox delivery failed", {
        outboxId: item.id,
        attempts,
        deadLetter,
        errorType: error instanceof Error ? error.name : "UnknownError",
      });
    }

  }

  return processed;
}

export async function runOutboxWorker(): Promise<void> {
  let stopping = false;
  const stop = () => {
    stopping = true;
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);

  try {
    while (!stopping) {
      try {
        const processed = await processOutboxBatch();
        if (processed === 0) await new Promise((resolve) => setTimeout(resolve, 15_000));
      } catch (error) {
        writeLog("error", "Lead outbox worker iteration failed", {
          errorType: error instanceof Error ? error.name : "UnknownError",
        });
        await new Promise((resolve) => setTimeout(resolve, 15_000));
      }
    }
  } finally {
    process.off("SIGINT", stop);
    process.off("SIGTERM", stop);
    await db.$disconnect();
  }
}

async function sendSafeLeadAlert(leadId: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ALERT_CHAT_ID;
  const adminBaseUrl = process.env.HUB_ADMIN_URL ?? process.env.NEXTAUTH_URL;
  if (!token || !chatId || !adminBaseUrl) {
    throw new Error("Telegram outbox configuration is incomplete");
  }

  const lead = await db.lead.findUnique({
    where: { id: leadId },
    select: { createdAt: true, serviceSlug: true },
  });
  if (!lead) throw new Error("Lead referenced by outbox item was not found");

  const leadNumber = await db.lead.count({
    where: { createdAt: { lte: lead.createdAt } },
  });
  const service = lead.serviceSlug?.replace(/[^a-zA-Z0-9_-]/g, "") ?? "не указана";
  const adminUrl = new URL("/admin", adminBaseUrl);
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: `Новая заявка #${leadNumber}\nУслуга: ${service}\n${adminUrl.toString()}`,
    }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Telegram notification failed with HTTP ${response.status}`);
  }
}

