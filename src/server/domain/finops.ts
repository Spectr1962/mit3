import type { PrismaClient } from "@prisma/client";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export interface ModelTariffRubPer1M {
  inputRubPer1M: number;
  outputRubPer1M: number;
}

export const MODEL_TARIFFS_RUB: Record<string, ModelTariffRubPer1M> = {
  "yandexgpt-lite": { inputRubPer1M: 200, outputRubPer1M: 200 },
  "yandexgpt-pro": { inputRubPer1M: 1200, outputRubPer1M: 1200 },
  "openai/gpt-4o-mini": { inputRubPer1M: 30, outputRubPer1M: 120 },
  "anthropic/claude-3.5-sonnet": { inputRubPer1M: 450, outputRubPer1M: 2250 },
};

export const DEFAULT_DAILY_LLM_BUDGET_RUB = 1500;
export const DEGRADATION_THRESHOLD_RATIO = 0.8;
export const GUEST_DAILY_GEO_RADAR_LIMIT = 1;
export const USER_DAILY_GEO_RADAR_LIMIT = 3;

export function calculateAiCallCostRub(params: {
  modelName: string;
  tokensIn: number;
  tokensOut: number;
}): number {
  const tariff = MODEL_TARIFFS_RUB[params.modelName] ?? {
    inputRubPer1M: 300,
    outputRubPer1M: 900,
  };
  const inCost =
    (Math.max(0, params.tokensIn) / 1_000_000) * tariff.inputRubPer1M;
  const outCost =
    (Math.max(0, params.tokensOut) / 1_000_000) * tariff.outputRubPer1M;
  return Number((inCost + outCost).toFixed(4));
}

export function evaluateBudgetGuardrail(params: {
  spentTodayRub: number;
  dailyBudgetRub?: number;
}): {
  mode: "FULL_POWER" | "DEGRADED_LITE" | "KILL_SWITCH_TRIPPED";
  utilizationPct: number;
  recommendedModel: string;
} {
  const budget =
    params.dailyBudgetRub && params.dailyBudgetRub > 0
      ? params.dailyBudgetRub
      : DEFAULT_DAILY_LLM_BUDGET_RUB;
  const utilizationPct = Number(
    ((params.spentTodayRub / budget) * 100).toFixed(1),
  );

  if (params.spentTodayRub >= budget) {
    return {
      mode: "KILL_SWITCH_TRIPPED",
      utilizationPct,
      recommendedModel: "none",
    };
  }

  if (params.spentTodayRub >= budget * DEGRADATION_THRESHOLD_RATIO) {
    return {
      mode: "DEGRADED_LITE",
      utilizationPct,
      recommendedModel: "yandexgpt-lite",
    };
  }

  return {
    mode: "FULL_POWER",
    utilizationPct,
    recommendedModel: "yandexgpt-pro",
  };
}

export function getMoscowDayWindow(now: Date = new Date()): {
  dateKey: string;
  windowStart: Date;
  windowReset: Date;
} {
  const mskOffsetMs = 3 * 3600 * 1000;
  const mskDate = new Date(now.getTime() + mskOffsetMs);
  const yyyy = mskDate.getUTCFullYear();
  const mm = String(mskDate.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(mskDate.getUTCDate()).padStart(2, "0");
  const dateKey = `${yyyy}-${mm}-${dd}`;

  const midnightMskUtc =
    Date.UTC(yyyy, mskDate.getUTCMonth(), mskDate.getUTCDate()) - mskOffsetMs;
  const nextMidnightMskUtc =
    Date.UTC(yyyy, mskDate.getUTCMonth(), mskDate.getUTCDate() + 1, 0, 0, 0) -
    mskOffsetMs;
  return {
    dateKey,
    windowStart: new Date(midnightMskUtc),
    windowReset: new Date(nextMidnightMskUtc),
  };
}

function normalizeIpAddress(rawIp: string | null | undefined): string | null {
  let address = rawIp?.split(",")[0]?.trim() ?? "";
  if (address.startsWith("[") && address.endsWith("]"))
    address = address.slice(1, -1);
  address = address.split("%")[0] ?? "";

  const version = isIP(address);
  if (version === 4)
    return address
      .split(".")
      .map((part) => String(Number(part)))
      .join(".");
  if (version !== 6) return null;

  const ipv4Tail = address.match(/(?:^|:)(\d{1,3}(?:\.\d{1,3}){3})$/)?.[1];
  if (ipv4Tail) {
    const octets = ipv4Tail.split(".").map((part) => Number(part));
    const groups = [
      ((octets[0] ?? 0) << 8) | (octets[1] ?? 0),
      ((octets[2] ?? 0) << 8) | (octets[3] ?? 0),
    ];
    address = `${address.slice(0, address.length - ipv4Tail.length)}${groups.map((group) => group.toString(16)).join(":")}`;
  }

  const halves = address.toLowerCase().split("::");
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves[1] ? halves[1].split(":") : [];
  const missingGroups = 8 - left.length - right.length;
  const groups = [
    ...left,
    ...Array(Math.max(0, missingGroups)).fill("0"),
    ...right,
  ].map((group) => Number.parseInt(group || "0", 16));
  if (
    groups.length !== 8 ||
    groups.some(
      (group) => !Number.isInteger(group) || group < 0 || group > 0xffff,
    )
  ) {
    return null;
  }

  if (
    groups.slice(0, 5).every((group) => group === 0) &&
    groups[5] === 0xffff
  ) {
    return `${groups[6]! >> 8}.${groups[6]! & 0xff}.${groups[7]! >> 8}.${groups[7]! & 0xff}`;
  }

  let bestStart = -1;
  let bestLength = 1;
  for (let index = 0; index < groups.length;) {
    if (groups[index] !== 0) {
      index++;
      continue;
    }
    let end = index;
    while (end < groups.length && groups[end] === 0) end++;
    if (end - index > bestLength) {
      bestStart = index;
      bestLength = end - index;
    }
    index = end;
  }

  if (bestStart < 0) return groups.map((group) => group.toString(16)).join(":");
  const before = groups
    .slice(0, bestStart)
    .map((group) => group.toString(16))
    .join(":");
  const after = groups
    .slice(bestStart + bestLength)
    .map((group) => group.toString(16))
    .join(":");
  return `${before}::${after}`;
}

export function createPrivacySafeIpQuotaKey(
  rawIp: string | null | undefined,
  secret: string,
): string {
  if (!secret)
    throw new Error(
      "AUTH_SECRET is required to create a privacy-safe Geo Radar quota key",
    );
  const address = normalizeIpAddress(rawIp) ?? "unknown";
  return createHmac("sha256", secret)
    .update(`geo_radar_guest_ip:${address}`)
    .digest("hex");
}

export async function consumeGeoRadarQuota(
  db: PrismaClient,
  params: {
    userId: string | null;
    rawIp: string | null | undefined;
    now?: Date;
  },
): Promise<{ allowed: boolean; remaining: number; limit: number }> {
  const { dateKey, windowReset } = getMoscowDayWindow(params.now);
  const limit = params.userId
    ? USER_DAILY_GEO_RADAR_LIMIT
    : GUEST_DAILY_GEO_RADAR_LIMIT;
  const subjectKey = params.userId
    ? `user:${params.userId}`
    : `ip:${createPrivacySafeIpQuotaKey(params.rawIp, process.env.AUTH_SECRET ?? "")}`;
  const bucketKey = `geo_radar:${subjectKey}:${dateKey}`;

  return db.$transaction(async (tx) => {
    const bucket = await tx.rateLimitBucket.upsert({
      where: { bucketKey },
      create: { bucketKey, hitsCount: 1, windowReset },
      update: { hitsCount: { increment: 1 } },
    });

    return {
      allowed: bucket.hitsCount <= limit,
      remaining: Math.max(0, limit - bucket.hitsCount),
      limit,
    };
  });
}

export async function recordAiUsageAndEnforceKillSwitch(
  db: PrismaClient,
  params: {
    featureKey: string;
    provider: string;
    modelName: string;
    promptVersionId?: string | null;
    workspaceId?: string | null;
    tokensIn: number;
    tokensOut: number;
    now?: Date;
  },
): Promise<{
  costRub: number;
  killSwitchTriggered: boolean;
  mode: "FULL_POWER" | "DEGRADED_LITE" | "KILL_SWITCH_TRIPPED";
}> {
  const now = params.now ?? new Date();
  const { windowStart, windowReset } = getMoscowDayWindow(now);
  const costRub = calculateAiCallCostRub({
    modelName: params.modelName,
    tokensIn: params.tokensIn,
    tokensOut: params.tokensOut,
  });

  const maxSerializationRetries = 5;
  for (let attempt = 0; ; attempt++) {
    try {
      return await db.$transaction(
        async (tx) => {
          await tx.aiUsageLog.create({
            data: {
              featureKey: params.featureKey,
              provider: params.provider,
              modelName: params.modelName,
              promptVersionId: params.promptVersionId ?? null,
              workspaceId: params.workspaceId ?? null,
              tokensIn: params.tokensIn,
              tokensOut: params.tokensOut,
              costRub,
              createdAt: now,
            },
          });

          const [usageAgg, radarSetting] = await Promise.all([
            tx.aiUsageLog.aggregate({
              where: { createdAt: { gte: windowStart, lt: windowReset } },
              _sum: { costRub: true },
            }),
            tx.systemSetting.findUnique({
              where: { key: "enable_public_geo_radar" },
            }),
          ]);

          const settingObj = (radarSetting?.valueJson as
            { enabled?: boolean; dailyBudgetRub?: number } | undefined) ?? {
            enabled: true,
            dailyBudgetRub: DEFAULT_DAILY_LLM_BUDGET_RUB,
          };

          const spentTodayRub = usageAgg._sum.costRub ?? 0;
          const guard = evaluateBudgetGuardrail({
            spentTodayRub,
            dailyBudgetRub: settingObj.dailyBudgetRub,
          });

          let killSwitchTriggered = false;
          if (
            guard.mode === "KILL_SWITCH_TRIPPED" &&
            settingObj.enabled !== false
          ) {
            killSwitchTriggered = true;
            await tx.systemSetting.upsert({
              where: { key: "enable_public_geo_radar" },
              update: {
                valueJson: { ...settingObj, enabled: false },
              },
              create: {
                key: "enable_public_geo_radar",
                valueJson: {
                  enabled: false,
                  dailyBudgetRub:
                    settingObj.dailyBudgetRub ?? DEFAULT_DAILY_LLM_BUDGET_RUB,
                },
              },
            });

            await tx.actionQueueItem.create({
              data: {
                type: "KILL_SWITCH_TRIGGERED",
                priority: 1,
                title: `Аварийный рубильник: дневной расход LLM достиг ${spentTodayRub.toFixed(2)} ₽`,
                detailsJson: {
                  spentTodayRub,
                  dailyBudgetRub:
                    settingObj.dailyBudgetRub ?? DEFAULT_DAILY_LLM_BUDGET_RUB,
                  featureKey: params.featureKey,
                },
                entityRef: "enable_public_geo_radar",
              },
            });
          }

          return {
            costRub,
            killSwitchTriggered,
            mode: guard.mode,
          };
        },
        { isolationLevel: "Serializable" },
      );
    } catch (error) {
      const isSerializationConflict =
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2034";
      if (!isSerializationConflict || attempt >= maxSerializationRetries)
        throw error;
    }
  }
}
