export type ScaleTierKey = "T1_MICRO" | "T2_SMALL" | "T3_MEDIUM" | "T4_ENTERPRISE";
export type InfraTierKey = "I0_NONE" | "I1_BASIC" | "I2_CUSTOM" | "I3_HIGHLOAD";

export interface PricingMultipliers {
  scale: Record<ScaleTierKey, number>;
  infra: Record<InfraTierKey, number>;
}

export const DEFAULT_PRICING_MULTIPLIERS: PricingMultipliers = {
  scale: {
    T1_MICRO: 1.0,
    T2_SMALL: 1.3,
    T3_MEDIUM: 1.7,
    T4_ENTERPRISE: 2.2,
  },
  infra: {
    I0_NONE: 1.0,
    I1_BASIC: 1.15,
    I2_CUSTOM: 1.35,
    I3_HIGHLOAD: 1.6,
  },
};

export interface CatalogServiceInput {
  uid: string;
  title: string;
  basePriceRub: number;
  slaDays: number;
  isActive: boolean;
}

export interface CatalogBundleInput {
  uid: string;
  title: string;
  basePriceRub: number;
  slaDays: number;
  isOneTimeAudit: boolean;
  isActive: boolean;
  serviceUids: string[];
}

export interface UpgradeCreditInput {
  availableRub: number;
  eligiblePreviousPaidRub: number;
  previousPaidAt: Date | null;
  now?: Date;
}

export interface EstimateCalculationInput {
  selectedBundleUid: string | null;
  selectedServiceUids: string[];
  scaleTier: ScaleTierKey;
  infraTier: InfraTierKey;
  catalog: {
    services: CatalogServiceInput[];
    bundles: CatalogBundleInput[];
    multipliers?: PricingMultipliers;
  };
  upgradeCredit?: UpgradeCreditInput;
}

export interface PricedLineItem {
  uid: string;
  title: string;
  basePriceRub: number;
  finalPriceRub: number;
  slaDays: number;
}

export interface BundleSwitchRecommendation {
  bundleUid: string;
  bundleTitle: string;
  bundlePriceRub: number;
  matchedServicesSumRub: number;
  savingsRub: number;
  coverageRatio: number;
}

export interface ImmutablePriceSnapshot {
  version: "v1";
  calculatedAt: string;
  scaleTier: ScaleTierKey;
  infraTier: InfraTierKey;
  multipliersApplied: {
    scale: number;
    infra: number;
  };
  bundle: (PricedLineItem & { includedServiceUids: string[] }) | null;
  extraServices: PricedLineItem[];
  deduplicatedServiceUids: string[];
  subtotalRub: number;
  discountAppliedRub: number;
  finalTotalRub: number;
  estimatedSlaDays: number;
}

export interface EstimateCalculationResult {
  snapshot: ImmutablePriceSnapshot;
  recommendedBundleSwitch: BundleSwitchRecommendation | null;
  upgradeCreditBreakdown: {
    appliedRub: number;
    reason: "APPLIED" | "NO_CREDIT" | "EXPIRED" | "ZERO_SUBTOTAL";
  };
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const UPGRADE_CREDIT_TTL_DAYS = 30;
const UPGRADE_CREDIT_FROM_PREV_RATE = 0.5;
const UPGRADE_CREDIT_MAX_ORDER_SHARE = 0.3;
const BUNDLE_RECOMMENDATION_THRESHOLD = 0.7;

export function roundPriceTo500(rawAmount: number): number {
  if (rawAmount <= 0) return 0;
  return Math.round(rawAmount / 500) * 500;
}

export function calculateTieredPrice(
  basePriceRub: number,
  scaleTier: ScaleTierKey,
  infraTier: InfraTierKey,
  multipliers: PricingMultipliers = DEFAULT_PRICING_MULTIPLIERS
): number {
  const sMult = multipliers.scale[scaleTier] ?? 1.0;
  const iMult = multipliers.infra[infraTier] ?? 1.0;
  return roundPriceTo500(basePriceRub * sMult * iMult);
}

export function calculateEstimate(input: EstimateCalculationInput): EstimateCalculationResult {
  const multipliers = input.catalog.multipliers ?? DEFAULT_PRICING_MULTIPLIERS;
  const now = input.upgradeCredit?.now ?? new Date();

  const serviceMap = new Map<string, CatalogServiceInput>();
  for (const s of input.catalog.services) {
    if (s.isActive) serviceMap.set(s.uid, s);
  }

  const bundleMap = new Map<string, CatalogBundleInput>();
  for (const b of input.catalog.bundles) {
    if (b.isActive) bundleMap.set(b.uid, b);
  }

  const uniqueSelectedServices = Array.from(new Set(input.selectedServiceUids)).filter((uid) =>
    serviceMap.has(uid)
  );

  let bundleLine: (PricedLineItem & { includedServiceUids: string[] }) | null = null;
  const includedInBundleSet = new Set<string>();

  if (input.selectedBundleUid && bundleMap.has(input.selectedBundleUid)) {
    const bnd = bundleMap.get(input.selectedBundleUid)!;
    const bundlePrice = calculateTieredPrice(bnd.basePriceRub, input.scaleTier, input.infraTier, multipliers);
    bundleLine = {
      uid: bnd.uid,
      title: bnd.title,
      basePriceRub: bnd.basePriceRub,
      finalPriceRub: bundlePrice,
      slaDays: bnd.slaDays,
      includedServiceUids: [...bnd.serviceUids],
    };
    for (const sUid of bnd.serviceUids) {
      includedInBundleSet.add(sUid);
    }
  }

  const deduplicatedServiceUids: string[] = [];
  const extraServices: PricedLineItem[] = [];

  for (const sUid of uniqueSelectedServices) {
    if (includedInBundleSet.has(sUid)) {
      deduplicatedServiceUids.push(sUid);
      continue;
    }
    const srv = serviceMap.get(sUid)!;
    extraServices.push({
      uid: srv.uid,
      title: srv.title,
      basePriceRub: srv.basePriceRub,
      finalPriceRub: calculateTieredPrice(srv.basePriceRub, input.scaleTier, input.infraTier, multipliers),
      slaDays: srv.slaDays,
    });
  }

  const bundleSubtotal = bundleLine ? bundleLine.finalPriceRub : 0;
  const servicesSubtotal = extraServices.reduce((acc, item) => acc + item.finalPriceRub, 0);
  const subtotalRub = bundleSubtotal + servicesSubtotal;

  let recommendedBundleSwitch: BundleSwitchRecommendation | null = null;
  if (!bundleLine && extraServices.length > 0) {
    const selectedSet = new Set(extraServices.map((s) => s.uid));
    let bestSavings = 0;

    for (const bnd of Array.from(bundleMap.values())) {
      if (bnd.serviceUids.length === 0) continue;
      const matched = bnd.serviceUids.filter((uid) => selectedSet.has(uid));
      const coverage = matched.length / bnd.serviceUids.length;
      if (coverage < BUNDLE_RECOMMENDATION_THRESHOLD) continue;

      const matchedSum = matched.reduce((sum, uid) => {
        const line = extraServices.find((x) => x.uid === uid);
        return sum + (line ? line.finalPriceRub : 0);
      }, 0);

      const bndPrice = calculateTieredPrice(bnd.basePriceRub, input.scaleTier, input.infraTier, multipliers);
      const savings = matchedSum - bndPrice;

      if (savings > bestSavings) {
        bestSavings = savings;
        recommendedBundleSwitch = {
          bundleUid: bnd.uid,
          bundleTitle: bnd.title,
          bundlePriceRub: bndPrice,
          matchedServicesSumRub: matchedSum,
          savingsRub: savings,
          coverageRatio: Number(coverage.toFixed(2)),
        };
      }
    }
  }

  let discountAppliedRub = 0;
  let creditReason: "APPLIED" | "NO_CREDIT" | "EXPIRED" | "ZERO_SUBTOTAL" = "NO_CREDIT";

  if (subtotalRub <= 0) {
    creditReason = "ZERO_SUBTOTAL";
  } else if (input.upgradeCredit && input.upgradeCredit.availableRub > 0 && input.upgradeCredit.eligiblePreviousPaidRub > 0) {
    const paidAt = input.upgradeCredit.previousPaidAt;
    const isExpired = !paidAt || now.getTime() - paidAt.getTime() > UPGRADE_CREDIT_TTL_DAYS * MS_PER_DAY;

    if (isExpired) {
      creditReason = "EXPIRED";
    } else {
      const fiftyPctPrev = Math.floor(input.upgradeCredit.eligiblePreviousPaidRub * UPGRADE_CREDIT_FROM_PREV_RATE);
      const thirtyPctCurrent = Math.floor(subtotalRub * UPGRADE_CREDIT_MAX_ORDER_SHARE);
      const rawCredit = Math.min(input.upgradeCredit.availableRub, fiftyPctPrev, thirtyPctCurrent);
      discountAppliedRub = Math.floor(rawCredit / 100) * 100;
      creditReason = discountAppliedRub > 0 ? "APPLIED" : "NO_CREDIT";
    }
  }

  const finalTotalRub = Math.max(0, subtotalRub - discountAppliedRub);
  const estimatedSlaDays = Math.max(
    bundleLine ? bundleLine.slaDays : 0,
    ...extraServices.map((s) => s.slaDays)
  );

  return {
    snapshot: {
      version: "v1",
      calculatedAt: now.toISOString(),
      scaleTier: input.scaleTier,
      infraTier: input.infraTier,
      multipliersApplied: {
        scale: multipliers.scale[input.scaleTier] ?? 1.0,
        infra: multipliers.infra[input.infraTier] ?? 1.0,
      },
      bundle: bundleLine,
      extraServices,
      deduplicatedServiceUids,
      subtotalRub,
      discountAppliedRub,
      finalTotalRub,
      estimatedSlaDays,
    },
    recommendedBundleSwitch,
    upgradeCreditBreakdown: {
      appliedRub: discountAppliedRub,
      reason: creditReason,
    },
  };
}

export interface DryRunDiffItem {
  uid: string;
  kind: "SERVICE" | "BUNDLE";
  title: string;
  oldPriceRub: number;
  newPriceRub: number;
  deltaRub: number;
  deltaPct: number;
}

export function calculatePricingDryRunDiff(params: {
  services: CatalogServiceInput[];
  bundles: CatalogBundleInput[];
  newServicePrices: Record<string, number>;
  newBundlePrices: Record<string, number>;
}): DryRunDiffItem[] {
  const diffs: DryRunDiffItem[] = [];

  for (const s of params.services) {
    const nextPrice = params.newServicePrices[s.uid];
    if (typeof nextPrice === "number" && nextPrice !== s.basePriceRub) {
      const delta = nextPrice - s.basePriceRub;
      diffs.push({
        uid: s.uid,
        kind: "SERVICE",
        title: s.title,
        oldPriceRub: s.basePriceRub,
        newPriceRub: nextPrice,
        deltaRub: delta,
        deltaPct: Number(((delta / s.basePriceRub) * 100).toFixed(1)),
      });
    }
  }

  for (const b of params.bundles) {
    const nextPrice = params.newBundlePrices[b.uid];
    if (typeof nextPrice === "number" && nextPrice !== b.basePriceRub) {
      const delta = nextPrice - b.basePriceRub;
      diffs.push({
        uid: b.uid,
        kind: "BUNDLE",
        title: b.title,
        oldPriceRub: b.basePriceRub,
        newPriceRub: nextPrice,
        deltaRub: delta,
        deltaPct: Number(((delta / b.basePriceRub) * 100).toFixed(1)),
      });
    }
  }

  return diffs;
}

export function checkLifecycleCascadeGuard(
  targetServiceUid: string,
  bundles: CatalogBundleInput[]
): { canArchive: boolean; blockingBundles: Array<{ uid: string; title: string }> } {
  const blocking = bundles
    .filter((b) => b.isActive && b.serviceUids.includes(targetServiceUid))
    .map((b) => ({ uid: b.uid, title: b.title }));

  return {
    canArchive: blocking.length === 0,
    blockingBundles: blocking,
  };
}
