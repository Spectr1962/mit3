import { type BusinessScaleTier } from "~/types/design-system";

export const SCALE_MULTIPLIERS: Record<BusinessScaleTier, number> = {
  T1_Solo: 1.0,
  T2_Small: 1.4,
  T3_Medium: 2.2,
  T4_Enterprise: 3.5,
};

export const FLOOR_PRICES: Record<BusinessScaleTier, number> = {
  T1_Solo: 25000,
  T2_Small: 45000,
  T3_Medium: 85000,
  T4_Enterprise: 160000,
};

export function calculateServicePrice(
  passThroughCost: number,
  aiValueBase: number,
  nicheComplexity: number,
  tier: BusinessScaleTier = "T1_Solo"
): number {
  const rawPrice = Math.round(
    passThroughCost + aiValueBase * (SCALE_MULTIPLIERS[tier] ?? 1) * nicheComplexity
  );
  return Math.max((FLOOR_PRICES[tier] ?? 0), rawPrice);
}
