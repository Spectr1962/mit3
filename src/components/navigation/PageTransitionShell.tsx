"use client";

import React from "react";
import { usePathname } from "next/navigation";

export function PageTransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="mit3-page-transition">
      {children}
    </div>
  );
}
