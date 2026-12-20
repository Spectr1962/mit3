import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateEstimate,
  calculatePricingDryRunDiff,
  checkLifecycleCascadeGuard,
  type CatalogBundleInput,
  type CatalogServiceInput,
} from "./pricing";

const MOCK_SERVICES: CatalogServiceInput[] = [
  { uid: "srv_001", title: "Аудит ниши", basePriceRub: 25000, slaDays: 5, isActive: true },
  { uid: "srv_002", title: "Лендинг PWA", basePriceRub: 45000, slaDays: 7, isActive: true },
  { uid: "srv_003", title: "Яндекс Директ", basePriceRub: 35000, slaDays: 5, isActive: true },
  { uid: "srv_004", title: "AI-бот RAG", basePriceRub: 40000, slaDays: 7, isActive: true },
];

const MOCK_BUNDLES: CatalogBundleInput[] = [
  {
    uid: "bnd_002",
    title: "Быстрый старт лидогенерации",
    basePriceRub: 50000,
    slaDays: 10,
    isOneTimeAudit: false,
    isActive: true,
    serviceUids: ["srv_002", "srv_003"],
  },
];

test("1. Дедупликация услуги, уже входящей в выбранный бандл (GAP-01)", () => {
  const res = calculateEstimate({
    selectedBundleUid: "bnd_002",
    selectedServiceUids: ["srv_003", "srv_004"],
    scaleTier: "T1_MICRO",
    infraTier: "I0_NONE",
    catalog: { services: MOCK_SERVICES, bundles: MOCK_BUNDLES },
  });

  assert.deepEqual(res.snapshot.deduplicatedServiceUids, ["srv_003"]);
  assert.equal(res.snapshot.extraServices.length, 1);
  assert.equal(res.snapshot.extraServices[0]?.uid, "srv_004");
  assert.equal(res.snapshot.subtotalRub, 90000);
});

test("2. Рекомендация замены набора услуг на выгодный бандл при покрытии >= 70%", () => {
  const res = calculateEstimate({
    selectedBundleUid: null,
    selectedServiceUids: ["srv_002", "srv_003"],
    scaleTier: "T1_MICRO",
    infraTier: "I0_NONE",
    catalog: { services: MOCK_SERVICES, bundles: MOCK_BUNDLES },
  });

  assert.ok(res.recommendedBundleSwitch);
  assert.equal(res.recommendedBundleSwitch?.bundleUid, "bnd_002");
  assert.equal(res.recommendedBundleSwitch?.savingsRub, 30000);
});

test("3. Модификаторы T2_SMALL + I1_BASIC и зачёт Upgrade Credit (GAP-02, GAP-03)", () => {
  const now = new Date("2026-12-19T12:00:00Z");
  const paid10DaysAgo = new Date("2026-12-09T12:00:00Z");

  const res = calculateEstimate({
    selectedBundleUid: "bnd_002",
    selectedServiceUids: [],
    scaleTier: "T2_SMALL",
    infraTier: "I1_BASIC",
    catalog: { services: MOCK_SERVICES, bundles: MOCK_BUNDLES },
    upgradeCredit: {
      availableRub: 25000,
      eligiblePreviousPaidRub: 25000,
      previousPaidAt: paid10DaysAgo,
      now,
    },
  });

  assert.equal(res.snapshot.subtotalRub, 75000);
  assert.equal(res.snapshot.discountAppliedRub, 12500);
  assert.equal(res.snapshot.finalTotalRub, 62500);
  assert.equal(res.upgradeCreditBreakdown.reason, "APPLIED");
});

test("4. Сгорание Upgrade Credit по истечении 30 дней", () => {
  const now = new Date("2026-12-19T12:00:00Z");
  const paid40DaysAgo = new Date("2026-11-09T12:00:00Z");

  const res = calculateEstimate({
    selectedBundleUid: "bnd_002",
    selectedServiceUids: [],
    scaleTier: "T1_MICRO",
    infraTier: "I0_NONE",
    catalog: { services: MOCK_SERVICES, bundles: MOCK_BUNDLES },
    upgradeCredit: {
      availableRub: 15000,
      eligiblePreviousPaidRub: 25000,
      previousPaidAt: paid40DaysAgo,
      now,
    },
  });

  assert.equal(res.snapshot.discountAppliedRub, 0);
  assert.equal(res.upgradeCreditBreakdown.reason, "EXPIRED");
});

test("5. Lifecycle Cascade Guard запрещает архивацию услуги из активного бандла (GAP-10)", () => {
  const guardBlocked = checkLifecycleCascadeGuard("srv_002", MOCK_BUNDLES);
  assert.equal(guardBlocked.canArchive, false);
  assert.equal(guardBlocked.blockingBundles[0]?.uid, "bnd_002");

  const guardAllowed = checkLifecycleCascadeGuard("srv_001", MOCK_BUNDLES);
  assert.equal(guardAllowed.canArchive, true);
});

test("6. Pricing Dry-Run Diff рассчитывает дельту Было -> Стало", () => {
  const diffs = calculatePricingDryRunDiff({
    services: MOCK_SERVICES,
    bundles: MOCK_BUNDLES,
    newServicePrices: { srv_001: 30000 },
    newBundlePrices: {},
  });

  assert.equal(diffs.length, 1);
  assert.equal(diffs[0]?.deltaRub, 5000);
  assert.equal(diffs[0]?.deltaPct, 20);
});
