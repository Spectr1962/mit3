"use client";

import { useCallback } from "react";

export type HapticStyle = "light" | "medium" | "selection" | "success";

export function useHaptic() {
  return useCallback((style: HapticStyle = "light") => {
    if (typeof window === "undefined" || !("vibrate" in navigator)) return;
    const patterns: Record<HapticStyle, number> = {
      selection: 8,
      light: 12,
      medium: 20,
      success: 30,
    };
    try {
      navigator.vibrate(patterns[style]);
    } catch {
      // Ignore on unsupported iOS WebViews
    }
  }, []);
}
