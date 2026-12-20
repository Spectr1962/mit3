import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateAiCallCostRub,
  consumeGeoRadarQuota,
  createPrivacySafeIpQuotaKey,
  evaluateBudgetGuardrail,
  getMoscowDayWindow,
  recordAiUsageAndEnforceKillSwitch,
} from "./finops";
import type { PrismaClient } from "@prisma/client";

const originalAuthSecret = process.env.AUTH_SECRET;

test("1. Точный расчёт себестоимости вызова LLM в рублях (Pass_Through_Cost)", () => {
  const cost = calculateAiCallCostRub({
    modelName: "yandexgpt-pro",
    tokensIn: 2000,
    tokensOut: 1000,
  });
  // (3000 / 1_000_000) * 1200 = 3.6 руб
  assert.equal(cost, 3.6);
});

test("2. Двухступенчатая защита бюджета: FULL_POWER -> DEGRADED_LITE (80%) -> KILL_SWITCH (100%)", () => {
  const normal = evaluateBudgetGuardrail({
    spentTodayRub: 500,
    dailyBudgetRub: 1500,
  });
  assert.equal(normal.mode, "FULL_POWER");
  assert.equal(normal.recommendedModel, "yandexgpt-pro");

  const degraded = evaluateBudgetGuardrail({
    spentTodayRub: 1250,
    dailyBudgetRub: 1500,
  });
  assert.equal(degraded.mode, "DEGRADED_LITE");
  assert.equal(degraded.recommendedModel, "yandexgpt-lite");

  const tripped = evaluateBudgetGuardrail({
    spentTodayRub: 1501,
    dailyBudgetRub: 1500,
  });
  assert.equal(tripped.mode, "KILL_SWITCH_TRIPPED");
  assert.equal(
    evaluateBudgetGuardrail({ spentTodayRub: 1500 }).mode,
    "KILL_SWITCH_TRIPPED",
  );
});

test("3. Расчёт суточного окна квотирования по московскому времени (UTC+3)", () => {
  const mskEvening = new Date("2026-12-19T20:30:00Z"); // 23:30 МСК 19 декабря
  const win1 = getMoscowDayWindow(mskEvening);
  assert.equal(win1.dateKey, "2026-12-19");

  const mskNight = new Date("2026-12-19T21:10:00Z"); // 00:10 МСК 20 декабря
  const win2 = getMoscowDayWindow(mskNight);
  assert.equal(win2.dateKey, "2026-12-20");
  assert.equal(win2.windowStart.toISOString(), "2026-12-19T21:00:00.000Z");
  assert.equal(win2.windowReset.toISOString(), "2026-12-20T21:00:00.000Z");
});

test("guest quota keys are private and distinguish individual IPs", () => {
  const firstIpKey = createPrivacySafeIpQuotaKey("192.0.2.1", "test-secret");
  assert.equal(
    firstIpKey,
    createPrivacySafeIpQuotaKey("::ffff:192.0.2.1", "test-secret"),
  );
  assert.notEqual(
    firstIpKey,
    createPrivacySafeIpQuotaKey("192.0.2.2", "test-secret"),
  );
  assert.equal(firstIpKey.includes("192.0.2.1"), false);
  assert.throws(
    () => createPrivacySafeIpQuotaKey("192.0.2.1", ""),
    /AUTH_SECRET/,
  );
});

test("concurrent guest quota claims use one atomic daily bucket", async () => {
  process.env.AUTH_SECRET = "test-secret";
  const buckets = new Map<string, { hitsCount: number; windowReset: Date }>();
  const db = {
    $transaction: async (callback: (tx: unknown) => unknown) =>
      callback({
        rateLimitBucket: {
          upsert: async ({
            where,
            create,
            update,
          }: {
            where: { bucketKey: string };
            create: { hitsCount: number; windowReset: Date };
            update: { hitsCount: { increment: number } };
          }) => {
            const existing = buckets.get(where.bucketKey);
            const bucket = existing
              ? {
                  ...existing,
                  hitsCount: existing.hitsCount + update.hitsCount.increment,
                }
              : {
                  hitsCount: create.hitsCount,
                  windowReset: create.windowReset,
                };
            buckets.set(where.bucketKey, bucket);
            return bucket;
          },
        },
      }),
  } as unknown as PrismaClient;

  const [first, second] = await Promise.all([
    consumeGeoRadarQuota(db, {
      userId: null,
      rawIp: "192.0.2.1",
      now: new Date("2026-12-19T21:10:00Z"),
    }),
    consumeGeoRadarQuota(db, {
      userId: null,
      rawIp: "192.0.2.1",
      now: new Date("2026-12-19T21:10:00Z"),
    }),
  ]);
  assert.equal([first, second].filter((claim) => claim.allowed).length, 1);
  assert.equal([first, second].filter((claim) => !claim.allowed).length, 1);
  assert.equal(buckets.size, 1);
});

test("LLM kill switch aggregates usage within the Moscow day and trips at 1,500 rubles", async () => {
  let aggregateWhere: unknown;
  let transactionOptions: unknown;
  let settingUpdated = false;
  let alertCreated = false;
  const tx = {
    aiUsageLog: {
      create: async () => undefined,
      aggregate: async ({ where }: { where: unknown }) => {
        aggregateWhere = where;
        return { _sum: { costRub: 1500 } };
      },
    },
    systemSetting: {
      findUnique: async () => null,
      upsert: async () => {
        settingUpdated = true;
      },
    },
    actionQueueItem: {
      create: async () => {
        alertCreated = true;
      },
    },
  };
  const db = {
    $transaction: async (
      callback: (value: typeof tx) => unknown,
      options: unknown,
    ) => {
      transactionOptions = options;
      return callback(tx);
    },
  } as unknown as PrismaClient;

  const result = await recordAiUsageAndEnforceKillSwitch(db, {
    featureKey: "geo_radar",
    provider: "test",
    modelName: "yandexgpt-lite",
    tokensIn: 1,
    tokensOut: 1,
    now: new Date("2026-12-19T21:10:00Z"),
  });

  assert.equal(result.mode, "KILL_SWITCH_TRIPPED");
  assert.equal(settingUpdated, true);
  assert.equal(alertCreated, true);
  assert.deepEqual(aggregateWhere, {
    createdAt: {
      gte: new Date("2026-12-19T21:00:00.000Z"),
      lt: new Date("2026-12-20T21:00:00.000Z"),
    },
  });
  assert.deepEqual(transactionOptions, { isolationLevel: "Serializable" });
});

test.after(() => {
  if (originalAuthSecret === undefined) delete process.env.AUTH_SECRET;
  else process.env.AUTH_SECRET = originalAuthSecret;
});
