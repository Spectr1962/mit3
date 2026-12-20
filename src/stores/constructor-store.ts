"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  calculateEstimate,
  DEFAULT_PRICING_MULTIPLIERS,
  type CatalogBundleInput,
  type CatalogServiceInput,
  type EstimateCalculationResult,
  type InfraTierKey,
  type PricingMultipliers,
  type ScaleTierKey,
  type UpgradeCreditInput,
} from "../server/domain/pricing";

export interface ConstructorStoreState {
  selectedBundleUid: string | null;
  selectedServiceUids: string[];
  scaleTier: ScaleTierKey;
  infraTier: InfraTierKey;
  applyUpgradeCredit: boolean;

  catalogServices: CatalogServiceInput[];
  catalogBundles: CatalogBundleInput[];
  multipliers: PricingMultipliers;
  upgradeCredit: UpgradeCreditInput | undefined;

  hydrateCatalog: (params: {
    services: CatalogServiceInput[];
    bundles: CatalogBundleInput[];
    multipliers?: PricingMultipliers;
    upgradeCredit?: UpgradeCreditInput;
  }) => void;
  selectBundle: (bundleUid: string | null) => void;
  toggleService: (serviceUid: string) => void;
  setScaleTier: (tier: ScaleTierKey) => void;
  setInfraTier: (tier: InfraTierKey) => void;
  setApplyUpgradeCredit: (apply: boolean) => void;
  acceptRecommendedBundleSwitch: () => void;
  resetConstructor: () => void;
  getCalculation: () => EstimateCalculationResult;
}

export const useConstructorStore = create<ConstructorStoreState>()(
  persist(
    (set, get) => ({
      selectedBundleUid: null,
      selectedServiceUids: [],
      scaleTier: "T1_MICRO",
      infraTier: "I0_NONE",
      applyUpgradeCredit: true,

      catalogServices: [],
      catalogBundles: [],
      multipliers: DEFAULT_PRICING_MULTIPLIERS,
      upgradeCredit: undefined,

      hydrateCatalog: (params) =>
        set({
          catalogServices: params.services,
          catalogBundles: params.bundles,
          multipliers: params.multipliers ?? DEFAULT_PRICING_MULTIPLIERS,
          upgradeCredit: params.upgradeCredit,
        }),

      selectBundle: (bundleUid) =>
        set((state) => {
          if (!bundleUid) {
            return { selectedBundleUid: null };
          }
          const targetBundle = state.catalogBundles.find((b) => b.uid === bundleUid);
          const includedSet = new Set(targetBundle?.serviceUids ?? []);
          return {
            selectedBundleUid: bundleUid,
            selectedServiceUids: state.selectedServiceUids.filter((uid) => !includedSet.has(uid)),
          };
        }),

      toggleService: (serviceUid) =>
        set((state) => {
          const exists = state.selectedServiceUids.includes(serviceUid);
          return {
            selectedServiceUids: exists
              ? state.selectedServiceUids.filter((uid) => uid !== serviceUid)
              : [...state.selectedServiceUids, serviceUid],
          };
        }),

      setScaleTier: (scaleTier) => set({ scaleTier }),
      setInfraTier: (infraTier) => set({ infraTier }),
      setApplyUpgradeCredit: (applyUpgradeCredit) => set({ applyUpgradeCredit }),

      acceptRecommendedBundleSwitch: () => {
        const currentCalc = get().getCalculation();
        const rec = currentCalc.recommendedBundleSwitch;
        if (!rec) return;
        get().selectBundle(rec.bundleUid);
      },

      resetConstructor: () =>
        set({
          selectedBundleUid: null,
          selectedServiceUids: [],
          scaleTier: "T1_MICRO",
          infraTier: "I0_NONE",
          applyUpgradeCredit: true,
        }),

      getCalculation: () => {
        const s = get();
        return calculateEstimate({
          selectedBundleUid: s.selectedBundleUid,
          selectedServiceUids: s.selectedServiceUids,
          scaleTier: s.scaleTier,
          infraTier: s.infraTier,
          catalog: {
            services: s.catalogServices,
            bundles: s.catalogBundles,
            multipliers: s.multipliers,
          },
          upgradeCredit: s.applyUpgradeCredit ? s.upgradeCredit : undefined,
        });
      },
    }),
    {
      name: "mit3-constructor-draft-v1",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        selectedBundleUid: state.selectedBundleUid,
        selectedServiceUids: state.selectedServiceUids,
        scaleTier: state.scaleTier,
        infraTier: state.infraTier,
        applyUpgradeCredit: state.applyUpgradeCredit,
      }),
    }
  )
);
