"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Layers,
  SlidersHorizontal,
  PlaySquare,
  UserCircle,
  WifiOff,
} from "lucide-react";
import { useHaptic } from "~/hooks/use-haptic";

const NAV_ITEMS = [
  { href: "/", label: "Витрина", icon: Compass },
  { href: "/solutions", label: "Решения", icon: Layers },
  { href: "/builder", label: "Конструктор", icon: SlidersHorizontal },
  { href: "/media", label: "Медиа", icon: PlaySquare },
  { href: "/account", label: "Кабинет", icon: UserCircle },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const haptic = useHaptic();
  const [keyboardOpen, setKeyboardOpen] = React.useState(false);
  const [isOffline, setIsOffline] = React.useState(false);

  React.useEffect(() => {
    const updateOnline = () => setIsOffline(!navigator.onLine);
    updateOnline();
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);

    const vv = window.visualViewport;
    const handleViewport = () => {
      if (!vv) return;
      setKeyboardOpen(window.innerHeight - vv.height > 150);
    };
    vv?.addEventListener("resize", handleViewport);

    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
      vv?.removeEventListener("resize", handleViewport);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      {isOffline && (
        <div className="fixed top-[calc(8px+env(safe-area-inset-top))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border bg-popover/90 px-3.5 py-1.5 text-xs font-medium shadow-md backdrop-blur-md">
          <WifiOff className="h-3.5 w-3.5 text-destructive" />
          <span>Офлайн-режим</span>
        </div>
      )}

      {/* Desktop Left Sidebar (>= 768px) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border/60 bg-surface-card/70 px-4 py-6 backdrop-blur-xl md:flex">
        <Link
          href="/"
          className="mb-8 flex items-center gap-2.5 px-2 text-xl font-bold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-extrabold text-primary-foreground">
            M3
          </span>
          <span>mit3</span>
        </Link>

        <nav aria-label="Основная навигация" className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors ${
                  active
                    ? "bg-primary/15 font-semibold text-primary"
                    : "text-text-secondary hover:bg-secondary/70 hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="rounded-2xl bg-secondary/70 p-3.5 text-xs text-text-secondary">
          <p className="font-semibold text-foreground">MIT3 Digital & MarTech</p>
          <p className="mt-1">Системный маркетинг, PWA и AI-агенты под ключ.</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="pb-[calc(64px+env(safe-area-inset-bottom))] md:pl-64 md:pb-12">
        {children}
      </div>

      {/* Mobile Bottom Tab Bar (< 768px) */}
      <nav
        aria-label="Нижняя панель навигации"
        className={`fixed inset-x-0 bottom-0 z-40 grid h-[calc(49px+env(safe-area-inset-bottom))] grid-cols-5 border-t border-border/60 bg-background/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl transition-transform duration-200 select-none md:hidden ${
          keyboardOpen ? "translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => haptic("selection")}
              className={`flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-95 ${
                active ? "text-primary" : "text-text-secondary"
              }`}
            >
              <Icon className="h-6 w-6" strokeWidth={active ? 2.25 : 1.75} />
              <span className="max-w-[68px] truncate text-[10px] leading-3 font-medium tracking-[-0.01em]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
