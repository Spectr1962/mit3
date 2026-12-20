"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_REGISTRY } from "~/config/nav-registry";

export function MobileFloatingPillNav() {
  const pathname = usePathname();
  const pillItems = NAV_REGISTRY.filter((i) => i.showInMobilePill);

  return (
    <nav
      aria-label="Мобильная навигация"
      data-print-hide="true"
      className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[var(--z-navigation)] flex justify-center px-3 md:hidden"
    >
      <div className="liquid-glass inline-flex items-center gap-1 rounded-full p-1.5">
        {pillItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[2.75rem] items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active
                  ? "bg-nav-elevated px-3.5 text-nav-text-primary shadow-xs"
                  : "w-[2.75rem] text-nav-text-secondary hover:text-nav-text-primary"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={active ? 2 : 1.75} />
              {active && (
                <span className="ml-2 whitespace-nowrap text-xs font-semibold tracking-[-0.01em]">
                  {item.mobileLabel}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
