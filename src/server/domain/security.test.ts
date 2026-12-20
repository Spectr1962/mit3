import test from "node:test";
import assert from "node:assert/strict";
import {
  checkZeroBurnKnowledgeAccess,
  createControlPlaneCookieValue,
  extractIpSubnet,
  hashUserAgent,
  hasWorkspacePermission,
  maskPhoneNumber,
  sanitizePublicReportPayload,
  verifyControlPlaneCookieValue,
} from "./security";

test("1. RBAC-матрица: Бухгалтер видит только биллинг и не имеет доступа к RAG", () => {
  assert.equal(
    hasWorkspacePermission("ACCOUNTANT", "workspace:view_billing"),
    true,
  );
  assert.equal(
    hasWorkspacePermission("ACCOUNTANT", "workspace:manage_knowledge_rag"),
    false,
  );
  assert.equal(
    hasWorkspacePermission(
      "ACCOUNTANT",
      "workspace:manage_settings_and_invites",
    ),
    false,
  );
  assert.equal(
    hasWorkspacePermission("OWNER", "workspace:manage_settings_and_invites"),
    true,
  );
});

test("2. Strict Zero-Burn Gate блокирует RAG до первой оплаты (isPaidActive=false)", () => {
  const unpaid = checkZeroBurnKnowledgeAccess({
    role: "OWNER",
    isPaidActive: false,
  });
  assert.equal(unpaid.allowed, false);
  assert.equal(unpaid.code, "PAYMENT_REQUIRED_ZERO_BURN");

  const paid = checkZeroBurnKnowledgeAccess({
    role: "MARKETER",
    isPaidActive: true,
  });
  assert.equal(paid.allowed, true);
  assert.equal(paid.code, "OK");
});

test("3. Step-Up сессия Мастер-панели валидируется при совпадении IP/24 и User-Agent", async () => {
  const secret = "super-secret-key-2026";
  const ownerTg = "123456789";
  const subnet = extractIpSubnet("95.165.12.44");
  const uaHash = await hashUserAgent("Mozilla/5.0 MacBookPro");
  const now = 1766140000;

  const cookie = await createControlPlaneCookieValue(
    {
      userId: "usr_1",
      telegramChatId: ownerTg,
      ipSubnet: subnet,
      uaHash,
      expiresAtUnix: now + 3600,
    },
    secret,
  );

  const validRes = await verifyControlPlaneCookieValue({
    cookieValue: cookie,
    secret,
    expectedOwnerTelegramId: ownerTg,
    currentIpSubnet: extractIpSubnet("95.165.12.99"), // Та же подсеть /24
    currentUaHash: uaHash,
    nowUnix: now + 100,
  });
  assert.equal(validRes.valid, true);

  const wrongSubnetRes = await verifyControlPlaneCookieValue({
    cookieValue: cookie,
    secret,
    expectedOwnerTelegramId: ownerTg,
    currentIpSubnet: extractIpSubnet("185.10.20.5"), // Другая подсеть
    currentUaHash: uaHash,
    nowUnix: now + 100,
  });
  assert.equal(wrongSubnetRes.valid, false);
});

test("4. Маскирование телефона и очистка публичного отчёта /r/[hash] от ПДн (152-ФЗ)", () => {
  assert.equal(maskPhoneNumber("+7 (916) 555-34-89"), "+7 (9**) ***-**-89");

  const rawReport = {
    domain: "klinika-test.ru",
    summary:
      "Найдены контакты: +7 (916) 555-34-89, info@klinika.ru, ИНН 7701234567",
    ownerPhone: "+79165553489",
  };

  const cleaned = sanitizePublicReportPayload(rawReport);
  assert.equal(cleaned.ownerPhone, "[СКРЫТО 152-ФЗ]");
  assert.equal(cleaned.summary.includes("555-34-89"), false);
  assert.equal(cleaned.summary.includes("7701234567"), false);
});

test("4a. Recursive PII sanitization masks nested strings and attacking keys", () => {
  const rawReport = {
    nested: {
      contacts: [
        "Напишите first.last@example.ru или позвоните 8 (916) 555-34-89",
        "ИНН/ОГРН: 7701234567 / 1234567890123",
      ],
      owner__proto__: "Иван Иванов",
      phone: "+7 916 555 34 89",
      first_name: "Иван",
      name: "Иванов",
    },
  };

  const cleaned = sanitizePublicReportPayload(rawReport);
  const nested = cleaned.nested as {
    contacts: string[];
    owner__proto__: string;
    phone: string;
    first_name: string;
    name: string;
  };
  assert.equal(nested.contacts[0]?.includes("first.last@example.ru"), false);
  assert.equal(nested.contacts[0]?.includes("+7"), false);
  assert.equal(nested.contacts[1]?.includes("7701234567"), false);
  assert.equal(nested["owner__proto__"], "[СКРЫТО 152-ФЗ]");
  assert.equal(nested.phone, "[СКРЫТО 152-ФЗ]");
  assert.equal(nested.first_name, "[СКРЫТО 152-ФЗ]");
  assert.equal(nested.name, "[СКРЫТО 152-ФЗ]");
});
