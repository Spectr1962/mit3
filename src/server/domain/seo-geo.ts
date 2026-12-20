export interface FaqEntry {
  q: string;
  a: string;
}

export interface NichePageValidationInput {
  macroSectorUid: string;
  h1Title: string;
  directAnswerBox: string;
  faqList: unknown;
  extraStopWords?: string[];
}

export interface GuardrailVerdict {
  passed: boolean;
  targetStatus: "PUBLISHED" | "GUARDRAIL_HOLD";
  reasons: string[];
}

export const CANONICAL_ORIGIN = "https://mit3.ru";

export function canonicalUrl(path = "/"): string {
  if (path === "/") return CANONICAL_ORIGIN;
  const normalizedPath = `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${CANONICAL_ORIGIN}${normalizedPath}`;
}

export function getNicheSolutionRouteSegment(fullSlug: string): string | null {
  const [industrySlug, bundleSlug, ...rest] = fullSlug.split("/");
  const isValidSlugPart = (slug: string | undefined) =>
    typeof slug === "string" &&
    /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(slug);

  if (
    rest.length > 0 ||
    !isValidSlugPart(industrySlug) ||
    !isValidSlugPart(bundleSlug)
  ) {
    return null;
  }

  return `${industrySlug}~${bundleSlug}`;
}

export function getNicheSolutionFullSlug(routeSegment: string): string | null {
  const [industrySlug, bundleSlug, ...rest] = routeSegment.split("~");
  const isValidSlugPart = (slug: string | undefined) =>
    typeof slug === "string" &&
    /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(slug);

  if (
    rest.length > 0 ||
    !isValidSlugPart(industrySlug) ||
    !isValidSlugPart(bundleSlug)
  ) {
    return null;
  }

  return `${industrySlug}/${bundleSlug}`;
}

export function getNicheSolutionPath(fullSlug: string): string | null {
  const routeSegment = getNicheSolutionRouteSegment(fullSlug);
  return routeSegment ? `/solutions/${routeSegment}` : null;
}

export function isSafePublicSeoPath(path: string): boolean {
  if (!path.startsWith("/") || /[{}]/.test(path)) return false;
  if (/^\/(?:workspace|admin|r|api)(?:\/|$)/i.test(path)) return false;
  if (/^\/(?:legal)(?:\/|$)/i.test(path)) return false;
  return true;
}

export function getValidFaqEntries(value: unknown): FaqEntry[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is FaqEntry =>
      typeof item === "object" &&
      item !== null &&
      !Array.isArray(item) &&
      "q" in item &&
      "a" in item &&
      typeof item.q === "string" &&
      item.q.trim().length > 0 &&
      typeof item.a === "string" &&
      item.a.trim().length > 0,
  );
}

export function evaluateDripFeedGate(params: {
  valueJson: unknown;
  authorizationSecret: string | null;
  cronSecret: string | undefined;
  now?: Date;
}): { passed: boolean; reason: string; nextRunAt?: Date } {
  if (!params.cronSecret || !params.cronSecret.trim()) {
    return { passed: false, reason: "CRON_SECRET_MISSING" };
  }
  if (
    !params.authorizationSecret ||
    params.authorizationSecret !== `Bearer ${params.cronSecret}`
  ) {
    return { passed: false, reason: "CRON_SECRET_INVALID" };
  }
  if (
    !params.valueJson ||
    typeof params.valueJson !== "object" ||
    Array.isArray(params.valueJson)
  ) {
    return { passed: false, reason: "DRIP_SETTING_MISSING" };
  }

  const setting = params.valueJson as Record<string, unknown>;
  if (setting.enabled !== true)
    return { passed: false, reason: "CRON_DISABLED" };
  if (
    typeof setting.nextRunAt !== "string" ||
    typeof setting.intervalMinutes !== "number"
  ) {
    return { passed: false, reason: "DRIP_SCHEDULE_INVALID" };
  }

  const nextRunAt = new Date(setting.nextRunAt);
  const intervalMinutes = setting.intervalMinutes;
  if (
    Number.isNaN(nextRunAt.getTime()) ||
    !Number.isInteger(intervalMinutes) ||
    intervalMinutes < 60 ||
    intervalMinutes > 10080
  ) {
    return { passed: false, reason: "DRIP_SCHEDULE_INVALID" };
  }

  const now = params.now ?? new Date();
  if (nextRunAt.getTime() > now.getTime()) {
    return { passed: false, reason: "DRIP_NOT_DUE", nextRunAt };
  }
  return {
    passed: true,
    reason: "OK",
    nextRunAt: new Date(now.getTime() + intervalMinutes * 60_000),
  };
}

export function isValidIndexNowKey(key: string | undefined): key is string {
  return typeof key === "string" && /^[A-Za-z0-9_-]{8,128}$/.test(key);
}

export const INDEXNOW_MAX_ATTEMPTS = 5;

export interface IndexNowRetryState {
  attemptCount: number;
  nextRetryAt: string | null;
  terminal: boolean;
}

export function decideIndexNowRetry(
  payload: unknown,
  result: { ok: boolean },
  now = new Date(),
): IndexNowRetryState {
  const previousCount =
    typeof payload === "object" &&
    payload !== null &&
    "attemptCount" in payload &&
    typeof payload.attemptCount === "number" &&
    Number.isInteger(payload.attemptCount) &&
    payload.attemptCount >= 0
      ? payload.attemptCount
      : 0;
  const attemptCount = Math.min(previousCount + 1, INDEXNOW_MAX_ATTEMPTS);
  const terminal = result.ok || attemptCount >= INDEXNOW_MAX_ATTEMPTS;
  if (terminal) return { attemptCount, nextRetryAt: null, terminal };

  const delayMinutes = Math.min(5 * 3 ** (attemptCount - 1), 24 * 60);
  return {
    attemptCount,
    nextRetryAt: new Date(now.getTime() + delayMinutes * 60_000).toISOString(),
    terminal: false,
  };
}

export function isIndexNowRetryDue(
  payload: unknown,
  now = new Date(),
): boolean {
  if (typeof payload !== "object" || payload === null) return false;
  if ("terminal" in payload && payload.terminal === true) return false;
  if (!("nextRetryAt" in payload) || typeof payload.nextRetryAt !== "string") {
    return false;
  }
  const nextRetryAt = new Date(payload.nextRetryAt);
  return (
    !Number.isNaN(nextRetryAt.getTime()) &&
    nextRetryAt.getTime() <= now.getTime()
  );
}

const DEFAULT_FORBIDDEN_PATTERNS: Array<{ pattern: RegExp; code: string }> = [
  {
    pattern: /гарант(ия|ию|ией|ии)\s*100\s*%/i,
    code: "FORBIDDEN_100_PCT_GUARANTEE",
  },
  { pattern: /100\s*%\s*результат/i, code: "FORBIDDEN_100_PCT_RESULT" },
  {
    pattern: /вылечим|излечим|постановка\s+диагноза/i,
    code: "MEDICAL_CLAIM_VIOLATION",
  },
  { pattern: /выиграем\s+(любой\s+)?суд/i, code: "LEGAL_OUTCOME_GUARANTEE" },
  { pattern: /без\s+предоплаты\s+навсегда/i, code: "MISLEADING_OFFER" },
];

const SENSITIVE_SECTORS = new Set(["sec_med", "sec_legal"]);

export function evaluateComplianceAndQuality(
  input: NichePageValidationInput,
): GuardrailVerdict {
  const reasons: string[] = [];
  const faqList = getValidFaqEntries(input.faqList);
  const faqListIsValid =
    Array.isArray(input.faqList) && faqList.length === input.faqList.length;

  if (!input.h1Title || input.h1Title.trim().length < 15) {
    reasons.push("QUALITY_H1_TOO_SHORT");
  }

  if (!input.directAnswerBox || input.directAnswerBox.trim().length < 120) {
    reasons.push("QUALITY_DIRECT_ANSWER_TOO_SHORT");
  }

  if (!faqListIsValid) {
    reasons.push("QUALITY_INVALID_FAQ_ENTRY");
  }

  if (faqList.length < 3) {
    reasons.push("QUALITY_INSUFFICIENT_FAQ_COUNT");
  }

  if (SENSITIVE_SECTORS.has(input.macroSectorUid)) {
    reasons.push("SENSITIVE_SECTOR_MANUAL_REVIEW");
  }

  const combinedText = [
    input.h1Title,
    input.directAnswerBox,
    ...faqList.map((f) => `${f.q} ${f.a}`),
  ].join(" ");

  for (const rule of DEFAULT_FORBIDDEN_PATTERNS) {
    if (rule.pattern.test(combinedText)) {
      reasons.push(rule.code);
    }
  }

  if (input.extraStopWords && input.extraStopWords.length > 0) {
    const lowerCombined = combinedText.toLowerCase();
    for (const word of input.extraStopWords) {
      const cleanWord = word.trim().toLowerCase();
      if (cleanWord && lowerCombined.includes(cleanWord)) {
        reasons.push(`CUSTOM_STOP_WORD:${cleanWord}`);
      }
    }
  }

  const passed = reasons.length === 0;
  return {
    passed,
    targetStatus: passed ? "PUBLISHED" : "GUARDRAIL_HOLD",
    reasons,
  };
}

export function buildNichePageJsonLd(params: {
  pageUrl: string;
  h1Title: string;
  directAnswerBox: string;
  industryName: string;
  priceFromRub: number;
  faqList: FaqEntry[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: params.h1Title,
        description: params.directAnswerBox,
        provider: {
          "@type": "Organization",
          name: "MIT3 Digital & MarTech",
          url: "https://mit3.ru",
        },
        areaServed: {
          "@type": "Country",
          name: "Россия",
        },
        audience: {
          "@type": "BusinessAudience",
          audienceType: params.industryName,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "RUB",
          price: params.priceFromRub,
          availability: "https://schema.org",
          url: params.pageUrl,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: params.faqList.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function renderLlmsTxtManifest(params: {
  bundles: Array<{
    uid: string;
    slug: string;
    title: string;
    subtitle: string;
    basePriceRub: number;
    slaDays: number;
  }>;
  industries: Array<{ slug: string; name: string; aiHookTitle: string | null }>;
}): string {
  const lines: string[] = [
    "# MIT3 Digital & MarTech (mit3.ru)",
    "",
    "> Экосистема цифрового маркетинга, PWA-платформ и AI-агентов для малого и среднего бизнеса РФ. Помогает предпринимателям выйти из зависимости от маркетплейсов и перегретого аукциона рекламы через собственный личный кабинет с прозрачной аналитикой и SLA.",
    "",
    "## Ключевые разделы и бесплатные инструменты",
    `- [Каталог услуг](${canonicalUrl("/services")}): Отдельные услуги и пакетные решения.`,
    `- [Пакетные решения](${canonicalUrl("/solutions")}): Готовые связки лидогенерации, PWA и AI-ботов с фиксированным сроком и ценой.`,
    `- [Интерактивный конструктор смет](${canonicalUrl("/constructor")}): Расчёт стоимости внедрения под масштаб бизнеса с дедупликацией пакетов.`,
    `- [GEO-Радар видимости в нейросетях](${canonicalUrl("/tools/geo-radar")}): Экспресс-диагностика готовности сайта к рекомендациям в Алисе, Яндекс Нейро и ChatGPT.`,
    `- [Кейсы внедрения](${canonicalUrl("/media")}): Подтверждённые результаты в формате Было / Стало.`,
    "",
    "## Флагманские пакеты под ключ",
  ];

  for (const b of params.bundles) {
    const path = `/solutions/${encodeURIComponent(b.slug)}`;
    if (!isSafePublicSeoPath(path)) continue;
    lines.push(
      `- [${b.title}](${canonicalUrl(path)}): ${b.subtitle}. Стоимость от ${b.basePriceRub.toLocaleString("ru-RU")} руб., срок ${b.slaDays} дн.`,
    );
  }

  lines.push("", "## Отраслевые решения и AI-агенты");
  for (const ind of params.industries) {
    const hook = ind.aiHookTitle ? ` — ${ind.aiHookTitle}` : "";
    lines.push(`- ${ind.name}${hook}`);
  }

  return lines.join("\n");
}
