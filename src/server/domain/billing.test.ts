import test from "node:test";
import assert from "node:assert/strict";
import {
  buildPaymentInstructions,
  calculateNpdTaxRub,
  detectIsB2BPayer,
  verifyWebhookPaymentAmount,
} from "./billing";

test("1. Определение B2B-плательщика по ИНН (10 или 12 цифр) и расчёт налога НПД 4% / 6%", () => {
  assert.equal(detectIsB2BPayer({ inn: null }), false);
  assert.equal(detectIsB2BPayer({ inn: "7701234567" }), true);
  assert.equal(detectIsB2BPayer({ inn: "770123456789" }), true);

  const b2cTax = calculateNpdTaxRub(50000, false);
  assert.equal(b2cTax.ratePct, 4);
  assert.equal(b2cTax.taxRub, 2000);

  const b2bTax = calculateNpdTaxRub(50000, true);
  assert.equal(b2bTax.ratePct, 6);
  assert.equal(b2bTax.taxRub, 3000);
});

test("2. Переключение биллинга с Самозанятого (NPD) на ИП (IP) меняет провайдера и закрывающие документы", () => {
  const npdRes = buildPaymentInstructions({
    taxRegime: "NPD",
    amountRub: 95000,
    invoiceNumber: "MIT3-2026-0001",
    payer: { inn: "7701234567", companyName: "ООО Ромашка" },
  });
  assert.equal(npdRes.providerType, "NPD_B2B_INVOICE");
  assert.equal(npdRes.closingDocumentType, "ACT_AND_MOY_NALOG_RECEIPT");

  const ipRes = buildPaymentInstructions({
    taxRegime: "IP",
    amountRub: 95000,
    invoiceNumber: "MIT3-2027-0001",
    payer: { inn: "7701234567", companyName: "ООО Ромашка" },
  });
  assert.equal(ipRes.providerType, "IP_B2B_EDO");
  assert.equal(ipRes.closingDocumentType, "UPD_EDO_OR_RECEIPT");
});

test("3. Сверка суммы входящего вебхука оплаты блокирует недоплату", () => {
  const ok = verifyWebhookPaymentAmount({ expectedAmountRub: 50000, receivedAmountRub: 50000 });
  assert.equal(ok.valid, true);

  const short = verifyWebhookPaymentAmount({ expectedAmountRub: 50000, receivedAmountRub: 35000 });
  assert.equal(short.valid, false);
  assert.equal(short.shortfallRub, 15000);
});
