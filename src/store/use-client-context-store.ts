"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ScaleTier = "T1_Solo" | "T2_Small" | "T3_Mid" | "T4_Enterprise";
export type InfraStage = "I0_Zero" | "I1_Basic" | "I2_CRM" | "I3_Enterprise";

export interface SelectedServiceItem {
  uid: string;
  title: string;
  price: number;
  quantity: number;
}

interface ClientContextState {
  scaleTier: ScaleTier;
  infraStage: InfraStage;
  selectedIndustryUid: string | null;
  selectedServices: Record<string, SelectedServiceItem>;
  recentSlugs: string[];
  setScaleTier: (tier: ScaleTier) => void;
  setInfraStage: (stage: InfraStage) => void;
  setIndustryUid: (uid: string | null) => void;
  toggleService: (item: Omit<SelectedServiceItem, "quantity">) => void;
  updateQuantity: (uid: string, quantity: number) => void;
  clearBuilder: () => void;
  addRecentSlug: (slug: string) => void;
}

export const useClientContextStore = create<ClientContextState>()(
  persist(
    (set) => ({
      scaleTier: "T1_Solo",
      infraStage: "I0_Zero",
      selectedIndustryUid: null,
      selectedServices: {},
      recentSlugs: [],
      setScaleTier: (scaleTier) => set({ scaleTier }),
      setInfraStage: (infraStage) => set({ infraStage }),
      setIndustryUid: (selectedIndustryUid) => set({ selectedIndustryUid }),
      toggleService: (item) =>
        set((state) => {
          const next = { ...state.selectedServices };
          if (next[item.uid]) {
            delete next[item.uid];
          } else {
            next[item.uid] = { ...item, quantity: 1 };
          }
          return { selectedServices: next };
        }),
      updateQuantity: (uid, quantity) =>
        set((state) => {
          const existing = state.selectedServices[uid];
          if (!existing) return state;
          if (quantity <= 0) {
            const next = { ...state.selectedServices };
            delete next[uid];
            return { selectedServices: next };
          }
          return {
            selectedServices: {
              ...state.selectedServices,
              [uid]: { ...existing, quantity },
            },
          };
        }),
      clearBuilder: () => set({ selectedServices: {} }),
      addRecentSlug: (slug) =>
        set((state) => ({
          recentSlugs: [slug, ...state.recentSlugs.filter((s) => s !== slug)].slice(0, 8),
        })),
    }),
    {
      name: "mit3-client-context-v1",
    },
  ),
);
