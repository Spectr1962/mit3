"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, Plus, Check, SlidersHorizontal } from "lucide-react";
import { useClientContextStore } from "~/store/use-client-context-store";
import { useHaptic } from "~/hooks/use-haptic";

interface ServiceItem {
  uid: string;
  title: string;
  semanticSummary: string;
  artifact: string;
  startPriceRub: number;
  treePath: string;
}

interface DomainItem {
  uid: string;
  title: string;
}

export function ServicesSearchClient({
  domains,
  items,
}: {
  domains: DomainItem[];
  items: ServiceItem[];
}) {
  const haptic = useHaptic();
  const { selectedServices, toggleService } = useClientContextStore();
  const [query, setQuery] = React.useState("");
  const [domainPrefix, setDomainPrefix] = React.useState("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesDomain =
        domainPrefix === "all" || item.treePath.startsWith(`${domainPrefix}.`);
      if (!matchesDomain) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.semanticSummary.toLowerCase().includes(q) ||
        item.uid.toLowerCase().includes(q)
      );
    });
  }, [items, query, domainPrefix]);

  const selectedCount = Object.keys(selectedServices).length;

  return (
    <div className="space-y-5 pb-24">
      {/* iOS Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по услугам, SEO, CRM, AI-агентам..."
          className="h-11 w-full rounded-xl bg-secondary/90 pr-10 pl-10 text-base outline-none focus:ring-2 focus:ring-primary"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Очистить поиск"
            className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-muted text-muted-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Пилюли направлений */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        <button
          type="button"
          onClick={() => {
            haptic("selection");
            setDomainPrefix("all");
          }}
          className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-semibold transition-colors ${
            domainPrefix === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-foreground hover:bg-secondary/80"
          }`}
        >
          Все ({items.length})
        </button>
        {domains.map((dom, idx) => {
          const prefix = String(idx + 1);
          const active = domainPrefix === prefix;
          return (
            <button
              key={dom.uid}
              type="button"
              onClick={() => {
                haptic("selection");
                setDomainPrefix(active ? "all" : prefix);
              }}
              className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-medium transition-colors ${
                active
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {dom.title.split(",")[0]}
            </button>
          );
        })}
      </div>

      {/* Результаты поиска (iOS Inset Grouped List) */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-card p-8 text-center">
          <p className="text-[16px] font-semibold">Ничего не найдено</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Попробуйте изменить запрос или сбросить фильтр направления.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border/50 overflow-hidden rounded-2xl bg-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          {filtered.map((item) => {
            const added = Boolean(selectedServices[item.uid]);
            return (
              <div
                key={item.uid}
                className="flex items-start justify-between gap-4 p-4"
              >
                <div className="flex-1">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.uid} · путь {item.treePath}
                  </span>
                  <h2 className="mt-0.5 text-[16px] leading-snug font-semibold">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {item.semanticSummary}
                  </p>
                  <p className="mt-2 text-[14px] font-bold text-primary">
                    от {item.startPriceRub.toLocaleString("ru-RU")} ₽
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    haptic("selection");
                    toggleService({
                      uid: item.uid,
                      title: item.title,
                      price: item.startPriceRub,
                    });
                  }}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-all active:scale-95 ${
                    added
                      ? "bg-[#34C759]/15 text-[#248A3D] dark:text-[#30D158]"
                      : "bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>В смете</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>В смету</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {selectedCount > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(49px+env(safe-area-inset-bottom))] z-30 border-t border-border/60 bg-background/85 px-4 py-3 backdrop-blur-xl md:bottom-0 md:left-64">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <span className="text-sm font-semibold">
              В смете выбрано услуг: {selectedCount}
            </span>
            <Link
              href="/builder"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Открыть Конструктор</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
