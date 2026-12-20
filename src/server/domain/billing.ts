import type { PaymentProviderType, TaxRegimeMode } from "@prisma/client";

export interface PayerRequisitesSnapshot {
  inn?: string | null;
  companyName?: string | null;
}

export interface PaymentInstructionResult {
  taxRegime: TaxRegimeMode;
  providerType: PaymentProviderType;
  isB2BPayer: boolean;
  estimatedTaxRatePct: number;
  estimatedTaxAmountRub: number;
  closingDocumentType: "ACT_AND_MOY_NALOG_RECEIPT" | "UPD_EDO_OR_RECEIPT";
  paymentSummaryText: string;
}

export function detectIsB2BPayer(payer: PayerRequisitesSnapshot): boolean {
  const cleanInn = (payer.inn ?? "").replace(/\D/g, "");
  return cleanInn.length === 10 || cleanInn.length === 12;
}

export function calculateNpdTaxRub(amountRub: number, isB2B: boolean): { ratePct: number; taxRub: number } {
  const ratePct = isB2B ? 6 : 4;
  const taxRub = Math.round((Math.max(0, amountRub) * ratePct) / 100);
  return { ratePct, taxRub };
}

export function buildPaymentInstructions(params: {
  taxRegime: TaxRegimeMode;
  amountRub: number;
  invoiceNumber: string;
  payer: PayerRequisitesSnapshot;
}): PaymentInstructionResult {
  const isB2B = detectIsB2BPayer(params.payer);

  if (params.taxRegime === "NPD") {
    const providerType: PaymentProviderType = isB2B ? "NPD_B2B_INVOICE" : "NPD_MANUAL_SBP";
    const { ratePct, taxRub } = calculateNpdTaxRub(params.amountRub, isB2B);

    return {
      taxRegime: "NPD",
      providerType,
      isB2BPayer: isB2B,
      estimatedTaxRatePct: ratePct,
      estimatedTaxAmountRub: taxRub,
      closingDocumentType: "ACT_AND_MOY_NALOG_RECEIPT",
      paymentSummaryText: isB2B
        ? `Счёт-оферта ${params.invoiceNumber} для ЮЛ/ИП от плательщика НПД (без НДС). После оплаты формируется чек из «Мой налог» и акт.`
        : `Оплата по СБП по счёту-оферте ${params.invoiceNumber} (плательщик НПД). Чек «Мой налог» отправляется автоматически.`,
    };
  }

  const providerType: PaymentProviderType = isB2B ? "IP_B2B_EDO" : "YUKASSA_SBP";
  const ratePct = 6;
  const taxRub = Math.round((Math.max(0, params.amountRub) * ratePct) / 100);

  return {
    taxRegime: "IP",
    providerType,
    isB2BPayer: isB2B,
    estimatedTaxRatePct: ratePct,
    estimatedTaxAmountRub: taxRub,
    closingDocumentType: "UPD_EDO_OR_RECEIPT",
    paymentSummaryText: isB2B
      ? `Безналичный счёт ИП ${params.invoiceNumber} (УСН, без НДС). Закрывающий УПД отправляется через ЭДО (Диадок / СБИС).`
      : `Онлайн-оплата через ЮKassa / СБП по заказу ${params.invoiceNumber} с фискальным чеком 54-ФЗ.`,
  };
}

export function verifyWebhookPaymentAmount(params: {
  expectedAmountRub: number;
  receivedAmountRub: number;
}): { valid: boolean; shortfallRub: number } {
  if (params.receivedAmountRub >= params.expectedAmountRub) {
    return { valid: true, shortfallRub: 0 };
  }
  return {
    valid: false,
    shortfallRub: params.expectedAmountRub - params.receivedAmountRub,
  };
}
