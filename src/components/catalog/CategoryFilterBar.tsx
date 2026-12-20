"use client";

import { useRef, type WheelEvent } from "react";
import { ChevronLeft, ChevronRight, X, RotateCcw } from "lucide-react";
import { useHaptic } from "~/hooks/useHaptic";

export interface TaxonomyDomainNode {
  uid: string;
  title: string;
  categories: Array<{ uid: string; title: string }>;
}

interface CategoryFilterBarProps {
  domains: TaxonomyDomainNode[];
  selectedL1: string | null;
  selectedL2: string | null;
  searchQuery: string;
  totalMatchingCount: number;
  onSelectL1: (uid: string | null) => void;
  onSelectL2: (uid: string | null) => void;
  onResetAll: () => void;
}

export function CategoryFilterBar({
  domains,
  selectedL1,
  selectedL2,
  searchQuery,
  totalMatchingCount,
  onSelectL1,
  onSelectL2,
  onResetAll,
}: CategoryFilterBarProps) {
  const haptic = useHaptic();
  const l2ScrollRef = useRef<HTMLDivElement>(null);

  const activeDomain = domains.find((d) => d.uid === selectedL1) ?? null;
  const visibleCategories = activeDomain
    ? activeDomain.categories
    : domains.flatMap((d) => d.categories);

  const activeCategory = visibleCategories.find((c) => c.uid === selectedL2) ?? null;
  const hasActiveFilters = Boolean(selectedL1 ?? selectedL2 ?? searchQuery.trim());

  // Прокрутка колёсиком мыши по горизонтали (требование macOS Tahoe 26)
  const handleWheelScroll = (e: WheelEvent<HTMLDivElement>) => {
    const el = l2ScrollRef.current;
    if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    el.scrollLeft += e.deltaY;
  };

  const scrollByOffset = (offset: number) => {
    haptic("light");
    l2ScrollRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section aria-label="Фильтрация каталога по направлениям и категориям" className="space-y-3">
      {/* Уровень L1: Направления (Домены) */}
      <div className="horizontal-scroll-safe flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            haptic("light");
            onSelectL1(null);
            onSelectL2(null);
          }}
          className={
            "touch-target shrink-0 rounded-pill px-4 py-2 text-caption font-medium transition-colors " +
            (!selectedL1
              ? "bg-accent-primary text-text-inverse font-semibold"
              : "bg-surface-card text-text-secondary border border-border-hairline hover:text-text-primary")
          }
        >
          Все направления
        </button>

        {domains.map((dom) => {
          const isSelected = selectedL1 === dom.uid;
          return (
            <button
              key={dom.uid}
              type="button"
              onClick={() => {
                haptic("light");
                onSelectL1(isSelected ? null : dom.uid);
                onSelectL2(null);
              }}
              className={
                "touch-target shrink-0 rounded-pill px-4 py-2 text-caption font-medium transition-colors " +
                (isSelected
                  ? "bg-accent-primary text-text-inverse font-semibold"
                  : "bg-surface-card text-text-secondary border border-border-hairline hover:text-text-primary")
              }
            >
              {dom.title}
            </button>
          );
        })}
      </div>

      {/* Уровень L2: Горизонтальная лента капсульных чипсов с фейдом и стрелками на десктопе */}
      <div className="relative flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Прокрутить категории влево"
          onClick={() => scrollByOffset(-240)}
          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-pill border border-border-hairline bg-surface-card text-text-secondary hover:text-text-primary md:flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          ref={l2ScrollRef}
          onWheel={handleWheelScroll}
          className="horizontal-scroll-safe flex flex-1 items-center gap-1.5 overflow-x-auto py-1"
        >
          {visibleCategories.map((cat) => {
            const isSelected = selectedL2 === cat.uid;
            return (
              <button
                key={cat.uid}
                type="button"
                onClick={() => {
                  haptic("light");
                  onSelectL2(isSelected ? null : cat.uid);
                }}
                className={
                  "touch-target shrink-0 rounded-pill px-3.5 py-1.5 text-caption transition-colors " +
                  (isSelected
                    ? "bg-accent-soft text-accent-primary font-semibold border border-accent-primary/30"
                    : "bg-surface-elevated text-text-secondary hover:text-text-primary")
                }
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Прокрутить категории вправо"
          onClick={() => scrollByOffset(240)}
          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-pill border border-border-hairline bg-surface-card text-text-secondary hover:text-text-primary md:flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Закреплённая панель контекста при активных фильтрах (Breadcrumbs + Pills + Сбросить всё + Счётчик) */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-elevated border border-border-hairline bg-surface-card px-3.5 py-2.5 text-caption">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-text-muted">Фильтры:</span>

            {activeDomain && (
              <span className="inline-flex items-center gap-1 rounded-pill bg-surface-elevated px-2.5 py-0.5 text-micro font-medium text-text-primary">
                <span>{activeDomain.title}</span>
                <button
                  type="button"
                  aria-label="Убрать фильтр направления"
                  onClick={() => {
                    haptic("light");
                    onSelectL1(null);
                    onSelectL2(null);
                  }}
                  className="text-text-muted hover:text-text-primary"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {activeCategory && (
              <span className="inline-flex items-center gap-1 rounded-pill bg-accent-soft px-2.5 py-0.5 text-micro font-semibold text-accent-primary">
                <span>{activeCategory.title}</span>
                <button
                  type="button"
                  aria-label="Убрать фильтр категории"
                  onClick={() => {
                    haptic("light");
                    onSelectL2(null);
                  }}
                  className="hover:opacity-75"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {searchQuery.trim() && (
              <span className="inline-flex items-center gap-1 rounded-pill bg-surface-elevated px-2.5 py-0.5 text-micro font-medium text-text-primary">
                <span>Запрос: «{searchQuery.trim()}»</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="tabular-price text-micro font-medium text-text-secondary">
              Найдено: <strong className="text-text-primary">{totalMatchingCount}</strong>
            </span>

            <button
              type="button"
              onClick={() => {
                haptic("medium");
                onResetAll();
              }}
              className="inline-flex items-center gap-1 text-micro font-semibold text-accent-primary hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Сбросить всё</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
