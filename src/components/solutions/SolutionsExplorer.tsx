"use client";

import Link from "next/link";
import { useState } from "react";

function formatRubFromKopecks(kopecks: number | null | undefined): string {
  if (kopecks == null) return "По запросу";
  const rubles = Math.round(kopecks / 100);
  return `от ${rubles.toLocaleString("ru-RU")} ₽`;
}

interface NavCategory {
  uid: string;
  tree_path: string;
  slug: string;
  title: string;
}

interface NavDomain {
  uid: string;
  tree_path: string;
  slug: string;
  title: string;
  semantic_summary: string;
  categories: NavCategory[];
}

interface FacetGroup {
  uid: string;
  slug: string;
  title: string;
  options: { value: string; slug: string; label: string }[];
}

function asStrArr(val: unknown): string[] {
  return Array.isArray(val) ? val.filter((x): x is string => typeof x === "string") : [];
}

interface SolutionItem {
  uid: string;
  primary_parent_uid: string | null;
  secondary_parent_uids: unknown;
  tree_path: string;
  node_type: string;
  lifecycle_stage: string;
  slug: string;
  title: string;
  semantic_summary: string;
  synonyms: unknown;
  negative_keywords: unknown;
  artifact: string | null;
  allowed_facets: unknown;
  price_from_kopecks: number | null;
}

export function SolutionsExplorer({
  domains,
  facets,
  initialItems,
}: {
  domains: NavDomain[];
  facets: FacetGroup[];
  initialItems: SolutionItem[];
}) {
  const [selectedDomainPath, setSelectedDomainPath] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<{
    uid: string;
    treePath: string;
  } | null>(null);
  const [selectedFacets, setSelectedFacets] = useState<string[]>([]);
  const [nodeTypeFilter, setNodeTypeFilter] = useState<
    "all" | "atom" | "bundle"
  >("all");
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);

  const activeDomain = domains.find((d) => d.tree_path === selectedDomainPath);

  const isLoading = false;
  const q = search.trim().toLowerCase();

  const filteredAll = initialItems.filter((node) => {
    if (nodeTypeFilter !== "all" && node.node_type !== nodeTypeFilter) return false;
    if (selectedDomainPath && !node.tree_path.startsWith(`${selectedDomainPath}.`)) return false;
    if (selectedCategory) {
      const sec = asStrArr(node.secondary_parent_uids);
      const isDirect = node.primary_parent_uid === selectedCategory.uid;
      const isBranch = node.tree_path.startsWith(`${selectedCategory.treePath}.`);
      const isSec = sec.includes(selectedCategory.uid);
      if (!isDirect && !isBranch && !isSec) return false;
    }
    if (selectedFacets.length > 0) {
      const allowed = asStrArr(node.allowed_facets);
      const ok = selectedFacets.every((sf) => {
        const [grp] = sf.split(":");
        return allowed.includes(sf) || allowed.includes(`${grp}:all`);
      });
      if (!ok) return false;
    }
    if (q.length >= 2) {
      const negs = asStrArr(node.negative_keywords).map((s) => s.toLowerCase());
      if (negs.some((sw) => q.includes(sw))) return false;
      const syns = asStrArr(node.synonyms).map((s) => s.toLowerCase());
      const match =
        node.title.toLowerCase().includes(q) ||
        node.semantic_summary.toLowerCase().includes(q) ||
        syns.some((s) => s.includes(q));
      if (!match) return false;
    }
    return true;
  });

  const data = {
    items: filteredAll.slice(offset, offset + 24),
    total: filteredAll.length,
    hasMore: offset + 24 < filteredAll.length,
  };

  const handleFacetSelect = (groupUid: string, value: string) => {
    setOffset(0);
    setSelectedFacets((prev) => {
      const withoutGroup = prev.filter((item) => !item.startsWith(`${groupUid}:`));
      return value ? [...withoutGroup, value] : withoutGroup;
    });
  };

  const resetAllFilters = () => {
    setSelectedDomainPath("");
    setSelectedCategory(null);
    setSelectedFacets([]);
    setNodeTypeFilter("all");
    setSearch("");
    setOffset(0);
  };

  const hasActiveFilters =
    Boolean(selectedDomainPath) ||
    Boolean(selectedCategory) ||
    selectedFacets.length > 0 ||
    nodeTypeFilter !== "all" ||
    search.trim().length >= 2;
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOffset(0);
            }}
            placeholder="Поиск по задаче или инструменту (Reels, PWA, Директ, AI, Авито)..."
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm shadow-xs outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border bg-muted/40 p-1 text-xs font-medium">
          {(["all", "bundle", "atom"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setNodeTypeFilter(mode);
                setOffset(0);
              }}
              className={`rounded-lg px-3 py-1.5 transition ${
                nodeTypeFilter === mode
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {mode === "all"
                ? "Все решения"
                : mode === "bundle"
                  ? "Пакеты «под ключ»"
                  : "Отдельные задачи"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            setSelectedDomainPath("");
            setSelectedCategory(null);
            setOffset(0);
          }}
          className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
            selectedDomainPath === ""
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-muted/60"
          }`}
        >
          Все направления (7)
        </button>
        {domains.map((domain) => (
          <button
            key={domain.uid}
            type="button"
            onClick={() => {
              setSelectedDomainPath(domain.tree_path);
              setSelectedCategory(null);
              setOffset(0);
            }}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
              selectedDomainPath === domain.tree_path
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted/60"
            }`}
          >
            {domain.title}
          </button>
        ))}
      </div>

      {activeDomain && activeDomain.categories.length > 0 && (
        <div className="space-y-2.5 rounded-xl border bg-muted/20 p-3.5">
          <p className="text-xs text-muted-foreground">
            {activeDomain.semantic_summary}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(null);
                setOffset(0);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                !selectedCategory
                  ? "bg-foreground text-background"
                  : "border bg-background text-foreground hover:bg-muted"
              }`}
            >
              Все разделы ветки
            </button>
            {activeDomain.categories.map((cat) => (
              <button
                key={cat.uid}
                type="button"
                onClick={() => {
                  setSelectedCategory({ uid: cat.uid, treePath: cat.tree_path });
                  setOffset(0);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  selectedCategory?.uid === cat.uid
                    ? "bg-foreground text-background"
                    : "border bg-background text-foreground hover:bg-muted"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {facets.map((group) => {
          const currentVal =
            selectedFacets.find((f) => f.startsWith(`${group.uid}:`)) ?? "";
          return (
            <div key={group.uid} className="space-y-1">
              <label className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {group.title}
              </label>
              <select
                value={currentVal}
                onChange={(e) => handleFacetSelect(group.uid, e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
              >
                <option value="">Любой вариант</option>
                {group.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-b pb-3 text-xs text-muted-foreground">
        <span>
          {isLoading
            ? "Подбираем решения..."
            : `Найдено решений: ${data?.total ?? 0}`}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="font-medium text-primary hover:underline"
          >
            Сбросить все фильтры
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-56 animate-pulse rounded-2xl border bg-muted/30"
            />
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => {
            const isBundle = item.node_type === "bundle";
            const isBeta = item.lifecycle_stage === "beta";

            return (
              <Link
                key={item.uid}
                href={`/solutions/${item.slug}`}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                  isBundle
                    ? "border-primary/40 bg-primary/[0.03]"
                    : "border-border bg-card"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {item.tree_path}
                    </span>
                    {isBundle && (
                      <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        Пакет «под ключ»
                      </span>
                    )}
                    {isBeta && (
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400">
                        AI / Новинка
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary">
                    {item.title}
                  </h3>

                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {item.semantic_summary}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t pt-3.5">
                  {item.artifact && (
                    <div className="line-clamp-1 text-[11px] text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Результат:{" "}
                      </span>
                      {item.artifact}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-foreground">
                      {formatRubFromKopecks(item.price_from_kopecks)}
                    </span>
                    <span className="text-xs font-medium text-primary group-hover:translate-x-0.5 transition">
                      Подробнее →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed p-10 text-center space-y-2">
          <p className="text-sm font-medium text-foreground">
            По выбранным параметрам точных совпадений не найдено
          </p>
          <p className="text-xs text-muted-foreground">
            Попробуйте изменить запрос или сбросить часть фильтров.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-2 inline-flex rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
          >
            Показать все решения
          </button>
        </div>
      )}

      {data && (offset > 0 || data.hasMore) && (
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={offset === 0}
            onClick={() => setOffset((prev) => Math.max(0, prev - 24))}
            className="rounded-xl border px-4 py-2 text-xs font-medium disabled:opacity-40"
          >
            ← Назад
          </button>
          <span className="text-xs text-muted-foreground">
            Показано {offset + 1}–{Math.min(offset + 24, data.total)} из{" "}
            {data.total}
          </span>
          <button
            type="button"
            disabled={!data.hasMore}
            onClick={() => setOffset((prev) => prev + 24)}
            className="rounded-xl border px-4 py-2 text-xs font-medium disabled:opacity-40"
          >
            Следующие 24 →
          </button>
        </div>
      )}
    </div>
  );
}
