"use client";

import { useVisualViewportOffset } from "~/hooks/useHaptic";

export function ViewportListener() {
  useVisualViewportOffset();
  return null;
}
