"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ACCOUNT_NAV_ITEMS,
  MEDIA_NAV_ITEMS,
  SERVICE_NAV_ITEMS,
  TOOL_NAV_ITEMS,
  isNavItemActive,
  type NavLinkItem,
} from "./nav-config";

function NavSection({
  title,
  items,
  pathname,
  withTopBorder = false,
}: {
  title: string;
  items: readonly NavLinkItem[];
  pathname: string;
  withTopBorder?: boolean;
}) {
  return (
    <div className={withTopBorder ? "border-t border-border-hairline pt-4" : ""}>
      <div className="hidden px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-text-muted lg:block">
        {title}
      </div>
      <div className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isNavItemActive(pathname, item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              title={item.label}
              className={`flex min-h-[2.75rem] items-center justify-center gap-3 rounded-[var(--radius-control)] px-2.5 text-sm font-medium transition lg:justify-start ${
                active
                  ? "bg-accent-soft font-semibold text-accent-primary"
                  : "text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              <span className="hidden truncate lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function DesktopAndTabletSidebar() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Основная навигация"
      className="fixed inset-y-0 left-0 z-[var(--z-navigation)] hidden flex-col justify-between border-r border-border-hairline bg-surface-card md:flex md:w-[4.75rem] lg:w-[15rem]"
    >
      <div className="flex h-[var(--ds-top-bar-h)] items-center justify-center border-b border-border-hairline px-4 lg:justify-start">
        <Link
          href="/"
          className="inline-flex min-h-[2.75rem] items-center gap-2.5 rounded-[var(--radius-control)] px-2 font-extrabold tracking-tight text-text-primary transition hover:opacity-80"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-accent-primary text-xs font-black text-text-inverse">
            M3
          </span>
          <span className="hidden text-lg lg:inline">
            mit3<span className="text-accent-primary">.ru</span>
          </span>
        </Link>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4 lg:px-3">
        <NavSection title="Услуги" items={SERVICE_NAV_ITEMS} pathname={pathname} />
        <NavSection title="Инструменты" items={TOOL_NAV_ITEMS} pathname={pathname} withTopBorder />
        <NavSection title="Медиацентр" items={MEDIA_NAV_ITEMS} pathname={pathname} withTopBorder />
      </div>

      <div className="space-y-1 border-t border-border-hairline bg-surface-card p-2.5 lg:p-3">
        {ACCOUNT_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isNavItemActive(pathname, item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              title={item.label}
              className={`flex min-h-[2.75rem] items-center justify-center gap-3 rounded-[var(--radius-control)] px-2.5 text-sm font-medium transition lg:justify-start ${
                active
                  ? "bg-accent-primary font-semibold text-text-inverse"
                  : "text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              <span className="hidden truncate lg:inline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
