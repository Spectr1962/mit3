import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  type BusinessScaleTier,
  type InfrastructureTier,
  type EstimateLineItemState,
} from "~/types/design-system";
import { calculateServicePrice } from "~/lib/pricing";

interface ClientStoreV42 {
  _hasHydrated: boolean;
  industryUid: string | null;
  nicheComplexity: number;
  scaleTier: BusinessScaleTier;
  infraTier: InfrastructureTier;
  estimateItems: Record<string, EstimateLineItemState>;

  setHasHydrated: (v: boolean) => void;
  setProfile: (data: {
    industryUid?: string | null;
    nicheComplexity?: number;
    scaleTier?: BusinessScaleTier;
    infraTier?: InfrastructureTier;
  }) => void;
  toggleUnit: (unitId: string) => void;
  addBundleWithDeduplication: (bundleId: string, includedUnitIds: string[], requiresCrm?: boolean) => void;
  removeBundle: (bundleId: string) => void;
  confirmHasCrm: () => void;
  getUnitPrice: (passThrough: number, aiBase: number) => number;
}

export const useClientContextStore = create<ClientStoreV42>()(
  persist(
    (set, get) => ({
      _hasHydrated: false,
      industryUid: null,
      nicheComplexity: 1.0,
      scaleTier: "T1_Solo",
      infraTier: "I0_Zero",
      estimateItems: {},

      setHasHydrated: (v) => set({ _hasHydrated: v }),

      setProfile: (data) =>
        set((state) => {
          const next = { ...state, ...data };
          if (
            data.infraTier &&
            data.infraTier !== "I0_Zero" &&
            next.estimateItems.itm_00007?.status === "auto-prerequisite"
          ) {
            const copy = { ...next.estimateItems };
            delete copy.itm_00007;
            next.estimateItems = copy;
          }
          return next;
        }),

      toggleUnit: (unitId) =>
        set((state) => {
          const current = state.estimateItems[unitId];
          if (current?.status === "included-in-bundle" || current?.status === "auto-prerequisite") {
            return state;
          }
          const copy = { ...state.estimateItems };
          if (current?.status === "selected") {
            delete copy[unitId];
          } else {
            copy[unitId] = {
              unitId,
              status: "selected",
              quantity: 1,
              wasSelectedBeforeBundle: true,
            };
          }
          return { estimateItems: copy };
        }),

      addBundleWithDeduplication: (bundleId, includedUnitIds, requiresCrm = false) =>
        set((state) => {
          const copy = { ...state.estimateItems };

          copy[bundleId] = {
            unitId: bundleId,
            status: "selected",
            quantity: 1,
            wasSelectedBeforeBundle: false,
          };

          for (const uid of includedUnitIds) {
            const prev = copy[uid];
            copy[uid] = {
              unitId: uid,
              status: "included-in-bundle",
              quantity: 1,
              parentBundleId: bundleId,
              wasSelectedBeforeBundle: prev?.status === "selected" || Boolean(prev?.wasSelectedBeforeBundle),
              lockedReason: `Входит в состав пакета ${bundleId}`,
            };
          }

          if (requiresCrm && state.infraTier === "I0_Zero" && !copy.itm_00007) {
            copy.itm_00007 = {
              unitId: "itm_00007",
              status: "auto-prerequisite",
              quantity: 1,
              lockedReason: "Обязательный фундамент при статусе «CRM не внедрена»",
              wasSelectedBeforeBundle: false,
            };
          }

          return { estimateItems: copy };
        }),

      removeBundle: (bundleId) =>
        set((state) => {
          const copy = { ...state.estimateItems };
          delete copy[bundleId];

          for (const [uid, item] of Object.entries(copy)) {
            if (item.parentBundleId === bundleId) {
              if (item.wasSelectedBeforeBundle) {
                copy[uid] = { unitId: uid, status: "selected", quantity: 1, wasSelectedBeforeBundle: true };
              } else {
                delete copy[uid];
              }
            }
          }
          return { estimateItems: copy };
        }),

      confirmHasCrm: () => {
        get().setProfile({ infraTier: "I1_Basic" });
      },

      getUnitPrice: (passThrough, aiBase) => {
        const { scaleTier, nicheComplexity, _hasHydrated } = get();
        const activeTier = _hasHydrated ? scaleTier : "T1_Solo";
        const activeComp = _hasHydrated ? nicheComplexity : 1.0;
        return calculateServicePrice(passThrough, aiBase, activeComp, activeTier);
      },
    }),
    {
      name: "mit3-client-profile-v42",
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);
