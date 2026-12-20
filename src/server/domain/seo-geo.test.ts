import test from "node:test";
import assert from "node:assert/strict";
import {
  buildNichePageJsonLd,
  decideIndexNowRetry,
  evaluateDripFeedGate,
  evaluateComplianceAndQuality,
  getNicheSolutionFullSlug,
  getNicheSolutionPath,
  getNicheSolutionRouteSegment,
  isIndexNowRetryDue,
  isSafePublicSeoPath,
  isValidIndexNowKey,
  renderLlmsTxtManifest,
} from "./seo-geo";

const VALID_ANSWER =
  "Внедрение PWA-витрины и AI-бота для строительной компании позволяет принимать заявки 24/7, автоматически считать предварительную смету и снизить зависимость от дорогого аукциона рекламы.";

const VALID_FAQ = [
  {
    q: "Сколько времени занимает запуск?",
    a: "Базовый запуск занимает 10 рабочих дней по договору.",
  },
  {
    q: "Как интегрируется с CRM?",
    a: "Заявки передаются в Битрикс24, amoCRM и Telegram.",
  },
  {
    q: "Какая стоимость поддержки?",
    a: "Поддержка включена в первый месяц после сдачи проекта.",
  },
];

test("1. Quality Gate и Compliance Guardrail пропускают качественную страницу в строительстве", () => {
  const verdict = evaluateComplianceAndQuality({
    macroSectorUid: "sec_build",
    h1Title: "Система продаж с AI-ботом для строительства домов",
    directAnswerBox: VALID_ANSWER,
    faqList: VALID_FAQ,
  });

  assert.equal(verdict.passed, true);
  assert.equal(verdict.targetStatus, "PUBLISHED");
  assert.equal(verdict.reasons.length, 0);
});

test("2. Compliance Guardrail отправляет медицину и стоп-слова 38-ФЗ в GUARDRAIL_HOLD", () => {
  const verdict = evaluateComplianceAndQuality({
    macroSectorUid: "sec_med",
    h1Title: "Продвижение стоматологии с гарантией 100% пациентов",
    directAnswerBox: VALID_ANSWER,
    faqList: VALID_FAQ,
  });

  assert.equal(verdict.passed, false);
  assert.equal(verdict.targetStatus, "GUARDRAIL_HOLD");
  assert.ok(verdict.reasons.includes("SENSITIVE_SECTOR_MANUAL_REVIEW"));
  assert.ok(verdict.reasons.includes("FORBIDDEN_100_PCT_GUARANTEE"));
});

test("2a. Quality Gate отклоняет FAQ с пустым вопросом или ответом после trim", () => {
  const verdict = evaluateComplianceAndQuality({
    macroSectorUid: "sec_build",
    h1Title: "Система продаж с AI-ботом для строительства домов",
    directAnswerBox: VALID_ANSWER,
    faqList: [
      { q: "", a: "Непустой ответ." },
      { q: "Вопрос без ответа?", a: " \t " },
      ...VALID_FAQ.slice(2),
    ],
  });

  assert.equal(verdict.passed, false);
  assert.equal(verdict.targetStatus, "GUARDRAIL_HOLD");
  assert.ok(verdict.reasons.includes("QUALITY_INVALID_FAQ_ENTRY"));
});

test("3. Генератор JSON-LD формирует валидные схемы Service и FAQPage в RUB", () => {
  const jsonLd = buildNichePageJsonLd({
    pageUrl: "https://mit3.ru",
    h1Title: "Система продаж с AI-ботом для строительства",
    directAnswerBox: VALID_ANSWER,
    industryName: "Строительство домов",
    priceFromRub: 95000,
    faqList: VALID_FAQ,
  });

  assert.equal(jsonLd["@graph"].length, 2);
  assert.equal(jsonLd["@graph"][0]?.offers?.priceCurrency, "RUB");
  assert.equal(jsonLd["@graph"][1]?.mainEntity?.length, 3);
});

test("3a. Niche fullSlug получает однозначный slug существующего solution handler", () => {
  const fullSlug = "stomatologiya/ai-sales-system";
  const routeSegment = getNicheSolutionRouteSegment(fullSlug);

  assert.equal(routeSegment, "stomatologiya~ai-sales-system");
  assert.equal(getNicheSolutionFullSlug(routeSegment ?? ""), fullSlug);
  assert.equal(
    getNicheSolutionPath(fullSlug),
    "/solutions/stomatologiya~ai-sales-system",
  );
  assert.equal(getNicheSolutionRouteSegment("stomatologiya/ai/sales"), null);
});

test("4. Генератор /llms.txt формирует чистый индекс без приватных роутов", () => {
  const txt = renderLlmsTxtManifest({
    bundles: [
      {
        uid: "bnd_001",
        slug: "express-audit",
        title: "Экспресс-диагностика",
        subtitle: "Аудит спроса",
        basePriceRub: 25000,
        slaDays: 5,
      },
    ],
    industries: [
      {
        slug: "stomatologiya",
        name: "Стоматология",
        aiHookTitle: "AI-администратор 24/7",
      },
    ],
  });

  assert.ok(txt.includes("https://mit3.ru"));
  assert.equal(txt.includes("/workspace"), false);
  assert.equal(txt.includes("{"), false);
  assert.equal(txt.includes("}"), false);
  assert.equal(txt.includes("https://mit3.ru/solutions/express-audit"), true);
  assert.equal(txt.includes("https://mit3.ru{"), false);
  assert.equal(isSafePublicSeoPath("/services"), true);
  assert.equal(isSafePublicSeoPath("/solutions/express-audit"), true);
  assert.equal(isSafePublicSeoPath("/workspace/dashboard"), false);
  assert.equal(isSafePublicSeoPath("/admin"), false);
  assert.equal(isSafePublicSeoPath("/r/abc"), false);
  assert.equal(isSafePublicSeoPath("/legal/privacy"), false);
});

test("5. Drip-Feed fail-closed при отсутствующем secret и setting", () => {
  assert.equal(
    evaluateDripFeedGate({
      valueJson: undefined,
      authorizationSecret: null,
      cronSecret: undefined,
    }).reason,
    "CRON_SECRET_MISSING",
  );
  assert.equal(
    evaluateDripFeedGate({
      valueJson: {
        enabled: true,
        nextRunAt: "2026-12-21T00:00:00.000Z",
        intervalMinutes: 1440,
      },
      authorizationSecret: "Bearer wrong",
      cronSecret: "correct",
    }).reason,
    "CRON_SECRET_INVALID",
  );
  assert.equal(
    evaluateDripFeedGate({
      valueJson: {
        enabled: false,
        nextRunAt: "2026-12-21T00:00:00.000Z",
        intervalMinutes: 1440,
      },
      authorizationSecret: "Bearer correct",
      cronSecret: "correct",
    }).reason,
    "CRON_DISABLED",
  );
});

test("6. Drip-Feed учитывает due schedule", () => {
  const due = evaluateDripFeedGate({
    valueJson: {
      enabled: true,
      nextRunAt: "2026-12-21T00:00:00.000Z",
      intervalMinutes: 1440,
    },
    authorizationSecret: "Bearer correct",
    cronSecret: "correct",
    now: new Date("2026-12-21T00:05:00.000Z"),
  });
  assert.equal(due.passed, true);

  const future = evaluateDripFeedGate({
    valueJson: {
      enabled: true,
      nextRunAt: "2026-12-21T00:10:00.000Z",
      intervalMinutes: 1440,
    },
    authorizationSecret: "Bearer correct",
    cronSecret: "correct",
    now: new Date("2026-12-21T00:05:00.000Z"),
  });
  assert.equal(future.passed, false);
  assert.equal(future.reason, "DRIP_NOT_DUE");
});

test("7. IndexNow key принимает только безопасный формат", () => {
  assert.equal(isValidIndexNowKey("abcDEF1234567890"), true);
  assert.equal(isValidIndexNowKey("bad/key"), false);
  assert.equal(isValidIndexNowKey(undefined), false);
});

test("8. IndexNow retry использует сохраняемый backoff и останавливается после лимита", () => {
  const now = new Date("2026-12-21T00:00:00.000Z");
  const firstFailure = decideIndexNowRetry({}, { ok: false }, now);
  assert.deepEqual(firstFailure, {
    attemptCount: 1,
    nextRetryAt: "2026-12-21T00:05:00.000Z",
    terminal: false,
  });
  assert.equal(isIndexNowRetryDue(firstFailure, now), false);
  assert.equal(
    isIndexNowRetryDue(firstFailure, new Date("2026-12-21T00:05:00.000Z")),
    true,
  );

  const finalFailure = decideIndexNowRetry(
    { attemptCount: 4 },
    { ok: false },
    now,
  );
  assert.equal(finalFailure.attemptCount, 5);
  assert.equal(finalFailure.nextRetryAt, null);
  assert.equal(finalFailure.terminal, true);
  assert.equal(
    isIndexNowRetryDue(finalFailure, new Date("2027-01-01T00:00:00.000Z")),
    false,
  );

  const success = decideIndexNowRetry({ attemptCount: 2 }, { ok: true }, now);
  assert.equal(success.attemptCount, 3);
  assert.equal(success.nextRetryAt, null);
  assert.equal(success.terminal, true);
});
