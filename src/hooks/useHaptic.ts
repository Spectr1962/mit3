"use client";

import { useEffect } from "react";
import { type HapticPattern } from "~/types/design-system";

const HAPTIC_DURATIONS: Record<HapticPattern, number | number[]> = {
  light: 10,
  medium: 20,
  success: Array.of(15, 40, 25),
  warning: Array.of(30, 50, 30),
};

export function useHaptic() {
  return (pattern: HapticPattern) => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(HAPTIC_DURATIONS[pattern]);
      } catch {
        // Игнорируем в iOS Safari
      }
    }
  };
}

export function useVisualViewportOffset() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const updateOffset = () => {
      const offset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty("--ds-vv-offset-bottom", `${offset}px`);
    };

    vv.addEventListener("resize", updateOffset);
    vv.addEventListener("scroll", updateOffset);
    updateOffset();

    return () => {
      vv.removeEventListener("resize", updateOffset);
      vv.removeEventListener("scroll", updateOffset);
    };
  }, []);
}
