"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PanelLeftClose, ChevronRight } from "lucide-react";
import {
  NAV_REGISTRY,
  type NavLevel1Item,
  type NavLevel2Item,
} from "~/config/nav-registry";
import { MobileFloatingPillNav } from "./MobileFloatingPillNav";

function isBranchActive(item: NavLevel1Item, pathname: string): boolean {
  if (item.href === "/" && pathname === "/") return true;
  if (item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`))) return true;
  for (const sub of item.children ?? []) {
    const subPath = sub.href.split("?")[0] ?? "";
    if (subPath && subPath !== "/" && (pathname === subPath || pathname.startsWith(`${subPath}/`))) {
      return true;
    }
    for (const leaf of sub.children ?? []) {
      const leafPath = leaf.href.split("?")[0] ?? "";
      if (leafPath && leafPath !== "/" && (pathname === leafPath || pathname.startsWith(`${leafPath}/`))) {
        return true;
      }
    }
  }
  return false;
}

export function NavigationShell() {
  const pathname = usePathname();
  const router = useRouter();
  const [level1Id, setLevel1Id] = useState<string | null>(null);
  const [level2Id, setLevel2Id] = useState<string | null>(null);

  const collapseAll = useCallback(() => {
    setLevel1Id(null);
    setLevel2Id(null);
  }, []);

  const activeL1: NavLevel1Item | undefined = NAV_REGISTRY.find(
    (item) => item.id === level1Id && item.children && item.children.length > 0
  );
  const activeL2: NavLevel2Item | undefined = activeL1?.children?.find(
    (sub) => sub.id === level2Id && sub.children && sub.children.length > 0
  );

  const isL2Open = Boolean(activeL1);
  const isL3Open = Boolean(activeL2);

  useEffect(() => {
    collapseAll();
  }, [pathname, collapseAll]);

  useEffect(() => {
    let offset = "5.5rem";
    if (isL2Open && isL3Open) {
      offset = "42.25rem";
    } else if (isL2Open) {
      offset = "20rem";
    }
    document.documentElement.style.setProperty("--nav-offset", offset);
  }, [isL2Open, isL3Open]);

  useEffect(() => {
    if (!isL2Open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") collapseAll();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-mit3-nav-shell='true']")) return;
      if (target.closest("button, input, select, textarea, a, [role='button'], [role='switch']")) {
        collapseAll();
        return;
      }
      collapseAll();
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, [isL2Open, collapseAll]);

  const handleL1Click = (item: NavLevel1Item) => {
    if (!item.children || item.children.length === 0) {
      collapseAll();
      router.push(item.href);
      return;
    }
    if (level1Id === item.id) {
      collapseAll();
    } else {
      setLevel1Id(item.id);
      setLevel2Id(null);
    }
  };

  const handleL2Click = (sub: NavLevel2Item) => {
    if (!sub.children || sub.children.length === 0) {
      collapseAll();
      router.push(sub.href);
      return;
    }
    setLevel2Id(level2Id === sub.id ? null : sub.id);
  };

  return (
    <div data-mit3-nav-shell="true">
      <aside
        aria-label="Навигационный рельс 1-го уровня"
        data-print-hide="true"
        style={{ backgroundColor: "var(--ds-nav-l1)" }}
        className={`mit3-motion-layer fixed inset-y-3 left-3 z-[var(--z-navigation)] hidden w-[4.25rem] flex-col items-center rounded-l-[var(--radius-sheet)] border border-nav-border py-4 shadow-lg transition-[border-radius] duration-[var(--motion-duration-base)] ease-[var(--motion-spring-snappy)] md:flex ${
          isL2Open ? "rounded-r-none" : "rounded-r-[var(--radius-sheet)]"
        }`}
      >
        <Link
          href="/"
          onClick={collapseAll}
          title="На главную mit3.ru"
          className="flex h-10 w-10 shrink-0 items-center justify-center text-base font-black tracking-tighter text-nav-text-primary transition-opacity duration-200 hover:opacity-75"
        >
          M3
        </Link>

        <nav className="my-auto flex flex-col items-center gap-1.5 px-2">
          {NAV_REGISTRY.map((item, idx) => {
            const Icon = item.icon;
            const showDivider =
              item.dividerBefore ||
              (item.zone === "bottom" && idx > 0 && NAV_REGISTRY[idx - 1]?.zone === "middle");
            const isSelected = level1Id ? level1Id === item.id : isBranchActive(item, pathname);
            return (
              <div key={item.id} className="flex flex-col items-center">
                {showDivider && <div className="my-1.5 h-px w-6 bg-nav-border" />}
                <button
                  type="button"
                  onClick={() => handleL1Click(item)}
                  title={item.label}
                  aria-label={item.label}
                  aria-expanded={level1Id === item.id}
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-[var(--motion-duration-fast)] ease-[var(--motion-spring-bounce)] active:scale-90 ${
                    isSelected
                      ? "bg-nav-elevated text-nav-text-primary shadow-xs"
                      : "text-nav-text-secondary hover:bg-nav-elevated/60 hover:text-nav-text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            );
          })}
        </nav>

        <div className="h-6 shrink-0" />
      </aside>
      <aside
        aria-label="Меню 2-го уровня"
        data-print-hide="true"
        style={{ backgroundColor: "var(--ds-nav-l2)" }}
        className={`mit3-motion-layer fixed inset-y-3 left-[5rem] z-[var(--z-sticky)] hidden flex-col justify-between overflow-hidden border-y border-r border-nav-border shadow-lg transition-all duration-[var(--motion-duration-base)] ease-[var(--motion-spring-snappy)] md:flex ${
          isL2Open ? "w-[14.5rem] opacity-100" : "pointer-events-none w-0 border-0 opacity-0"
        } ${isL3Open ? "rounded-r-none" : "rounded-r-[var(--radius-sheet)]"}`}
      >
        {activeL1 && (
          <div
            className={`mit3-motion-layer flex h-full w-[14.5rem] shrink-0 flex-col justify-between p-3.5 pt-4 transition-transform duration-[var(--motion-duration-base)] ease-[var(--motion-spring-snappy)] ${
              isL2Open ? "translate-x-0" : "-translate-x-3"
            }`}
          >
            <div className="space-y-1">
              {(activeL1.children ?? []).map((sub) => {
                const SubIcon = sub.icon;
                const subActive = level2Id
                  ? level2Id === sub.id
                  : pathname === sub.href.split("?")[0];
                const hasL3 = Boolean(sub.children && sub.children.length > 0);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleL2Click(sub)}
                    className={`flex min-h-[2.65rem] w-full items-center justify-between rounded-full px-3 text-left text-xs transition-all duration-[var(--motion-duration-fast)] ease-[var(--motion-spring-snappy)] active:scale-[0.98] ${
                      subActive
                        ? "bg-nav-elevated font-semibold text-nav-text-primary shadow-xs"
                        : "font-medium text-nav-text-secondary hover:bg-nav-elevated/50 hover:text-nav-text-primary"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <SubIcon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      <span className="truncate">{sub.label}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      {sub.badge && (
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-neutral-950 shadow-xs">
                          {sub.badge}
                        </span>
                      )}
                      {hasL3 && (
                        <ChevronRight
                          className={`h-3.5 w-3.5 text-nav-text-muted transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-spring-snappy)] ${
                            level2Id === sub.id ? "rotate-90 text-nav-text-primary" : ""
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-nav-border pt-2.5">
              <div className="rounded-[var(--radius-card)] border border-nav-border bg-nav-elevated/70 p-3">
                <div className="text-xs font-bold text-nav-text-primary">База знаний и кейсы</div>
                <p className="mt-1 text-[11px] leading-snug text-nav-text-secondary">
                  Разборы внедрения PWA и AI-агентов в формате Было / Стало
                </p>
                <Link
                  href="/media"
                  onClick={collapseAll}
                  className="mt-2 inline-flex min-h-[1.85rem] items-center rounded-full bg-white px-3 text-[11px] font-bold text-neutral-950 transition hover:opacity-90 active:scale-95"
                >
                  Смотреть разборы
                </Link>
              </div>
            </div>
          </div>
        )}
      </aside>

      <aside
        aria-label="Меню 3-го уровня"
        data-print-hide="true"
        style={{ backgroundColor: "var(--ds-nav-l3)" }}
        className={`mit3-motion-layer fixed inset-y-3 left-[19.5rem] z-[var(--z-sticky)] hidden flex-col justify-between overflow-hidden rounded-r-[var(--radius-sheet)] border-y border-r border-nav-border shadow-lg transition-all duration-[var(--motion-duration-base)] ease-[var(--motion-spring-snappy)] md:flex ${
          isL3Open ? "w-[22rem] opacity-100" : "pointer-events-none w-0 border-0 opacity-0"
        }`}
      >
        {activeL2 && (
          <div
            className={`mit3-motion-layer flex h-full w-[22rem] shrink-0 flex-col p-5 transition-transform duration-[var(--motion-duration-base)] ease-[var(--motion-spring-snappy)] ${
              isL3Open ? "translate-x-0" : "-translate-x-3"
            }`}
          >
            <div className="flex items-center justify-between border-b border-nav-border pb-3.5">
              <span className="truncate text-base font-bold text-nav-text-primary">{activeL2.label}</span>
              <button
                type="button"
                onClick={() => setLevel2Id(null)}
                title="Свернуть 3-й уровень"
                className="flex h-8 w-8 items-center justify-center rounded-full text-nav-text-muted transition hover:text-nav-text-primary active:scale-90"
              >
                <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-1 divide-y divide-nav-border">
              {(activeL2.children ?? []).map((item3) => {
                const active3 = pathname === item3.href.split("?")[0];
                return (
                  <Link
                    key={item3.id}
                    href={item3.href}
                    onClick={collapseAll}
                    className={`flex min-h-[3.25rem] items-center justify-between py-3 text-sm transition-colors duration-[var(--motion-duration-fast)] ${
                      active3
                        ? "font-bold text-nav-text-primary"
                        : "font-medium text-nav-text-secondary hover:text-nav-text-primary"
                    }`}
                  >
                    <span className="truncate">{item3.label}</span>
                    {item3.badge && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-neutral-950 shadow-xs">
                        {item3.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </aside>

      <MobileFloatingPillNav />
    </div>
  );
}
