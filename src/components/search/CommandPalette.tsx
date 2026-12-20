"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Search, X, Package, LayoutGrid, Building2, ArrowUpRight } from "lucide-react";
import { useHaptic } from "~/hooks/useHaptic";

export interface SearchIndexItem {
  uid: string;
  type: "bundle" | "service" | "industry";
  title: string;
  href: string;
  subtitle: string;
  synonyms?: string[];
  negativeKeywords?: string[];
  priceLabel?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: SearchIndexItem[];
}

export function CommandPalette({ open, onClose, items }: CommandPaletteProps) {
  const router = useRouter();
  const haptic = useHaptic();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => inputRef.current?.focus(), 30);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
    };
  }, [open]);

  // Поиск по заголовку, описанию, Synonyms с отсечением по Negative_Keywords
  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return items.slice(0, 8);
    }

    return items
      .filter((item) => {
        const isBlockedByNegative = item.negativeKeywords?.some((neg) =>
          q.includes(neg.toLowerCase())
        );
        if (isBlockedByNegative) return false;

        const inTitle = item.title.toLowerCase().includes(q);
        const inSub = item.subtitle.toLowerCase().includes(q);
        const inSynonyms = item.synonyms?.some((syn) => syn.toLowerCase().includes(q));

        return inTitle || inSub || Boolean(inSynonyms);
      })
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelectItem = (item: SearchIndexItem) => {
    haptic("medium");
    onClose();
    router.push(item.href);
  };

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Глобальный поиск по каталогу MIT3"
      className="fixed inset-0 z-command flex items-start justify-center md:pt-[10dvh] md:px-4"
    >
      <div
        onClick={() => {
          haptic("light");
          onClose();
        }}
        className="fixed inset-0 bg-black/55 backdrop-blur-[3px]"
      />

      <div className="relative z-10 flex h-dvh w-full flex-col bg-surface-overlay text-text-primary md:h-auto md:max-h-[72dvh] md:max-w-2xl md:rounded-sheet md:border md:border-border-hairline md:shadow-2xl">
        {/* Поисковая строка (16px text-body защищает от автозума iOS Safari) */}
        <div className="flex items-center gap-3 border-b border-border-hairline px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-accent-primary" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                onClose();
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  filteredResults.length > 0 ? (prev + 1) % filteredResults.length : 0
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  filteredResults.length > 0
                    ? (prev - 1 + filteredResults.length) % filteredResults.length
                    : 0
                );
              } else if (e.key === "Enter" && filteredResults[activeIndex]) {
                e.preventDefault();
                handleSelectItem(filteredResults[activeIndex]);
              }
            }}
            placeholder="Например: RAG-бот, Яндекс Директ, стоматология, сметчик..."
            className="min-w-0 flex-1 bg-transparent text-body text-text-primary placeholder:text-text-muted focus:outline-none"
          />

          {query && (
            <button
              type="button"
              aria-label="Очистить запрос"
              onClick={() => setQuery("")}
              className="rounded-pill p-1 text-text-muted hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              haptic("light");
              onClose();
            }}
            className="touch-target rounded-control bg-surface-elevated px-2.5 py-1.5 text-caption font-medium text-text-secondary hover:text-text-primary"
          >
            Закрыть
          </button>
        </div>

        {/* Список результатов */}
        <div className="flex-1 overflow-y-auto overscroll-y-contain p-2">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-body font-medium text-text-primary">
                Ничего не найдено по запросу «{query}»
              </p>
              <p className="mt-1 text-caption text-text-secondary">
                Попробуйте ввести задачу проще (например: «лендинг», «чат-бот», «строительство»).
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredResults.map((item, idx) => {
                const isHighlighted = idx === activeIndex;
                const Icon =
                  item.type === "bundle"
                    ? Package
                    : item.type === "industry"
                      ? Building2
                      : LayoutGrid;

                const badgeLabel =
                  item.type === "bundle"
                    ? "Пакет под ключ"
                    : item.type === "industry"
                      ? "Отрасль"
                      : "Услуга";

                return (
                  <button
                    key={item.uid}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelectItem(item)}
                    className={
                      "flex w-full items-center justify-between gap-3 rounded-elevated px-3.5 py-3 text-left transition-colors " +
                      (isHighlighted ? "bg-surface-elevated" : "hover:bg-surface-elevated/60")
                    }
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent-primary">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="rounded-badge bg-surface-card px-1.5 py-0.5 text-micro font-medium text-text-secondary border border-border-hairline">
                            {badgeLabel}
                          </span>
                          {item.priceLabel && (
                            <span className="tabular-price text-micro font-semibold text-accent-primary">
                              {item.priceLabel}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 truncate text-body font-medium text-text-primary">
                          {item.title}
                        </p>
                        <p className="truncate text-caption text-text-secondary">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
