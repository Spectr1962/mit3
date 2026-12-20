"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useClientContextStore, type ScaleTier } from "~/store/use-client-context-store";
import { useHaptic } from "~/hooks/use-haptic";

interface BundleCardItem {
  uid: string;
  slug: string;
  title: string;
  semanticSummary: string;
  artifact: string;
  kpi: string;
  tier: string;
  startPriceRub: number;
  allowedFacets: string[];
  lifecycleStage: string;
}

interface IndustryFilterItem {
  uid: string;
  title: string;
  facetCode: string;
  complexityMultiplier: number;
}

const TIER_LABELS: Record<ScaleTier, { label: string; mult: number }> = {
  T1_Solo: { label: "Соло / 1–2 чел.", mult: 1.0 },
  T2_Small: { label: "Малый / 3–10", mult: 1.4 },
  T3_Mid: { label: "Средний / 10–40", mult: 2.2 },
  T4_Enterprise: { label: "Сеть / 40+", mult: 3.5 },
};

export function SolutionsCatalog({
  bundles,
  industries,
}: {
  bundles: BundleCardItem[];
  industries: IndustryFilterItem[];
}) {
  const haptic = useHaptic();
  const { scaleTier, setScaleTier, selectedIndustryUid, setIndustryUid } =
    useClientContextStore();

  const activeIndustry = industries.find((i) => i.uid === selectedIndustryUid) ?? null;

  const filtered = React.useMemo(() => {
    if (!activeIndustry) return bundles;
    return bundles.filter(
      (b) =>
        b.allowedFacets.includes("fct_01:all") ||
        b.allowedFacets.includes(`fct_01:${activeIndustry.facetCode}`),
    );
  }, [bundles, activeIndustry]);

  const calcDisplayPrice = (base: number) => {
    const scaleMult = TIER_LABELS[scaleTier].mult;
    const nicheMult =
      scaleTier === "T1_Solo" ? 1.0 : (activeIndustry?.complexityMultiplier ?? 1.15);
    return Math.max(25000, Math.round((base * scaleMult * nicheMult) / 1000) * 1000);
  };

  return (
    <div className="space-y-6">
      {/* Фильтр по отраслям (горизонтальный скролл пилюль) */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        <button
          type="button"
          onClick={() => {
            haptic("selection");
            setIndustryUid(null);
          }}
          className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-semibold transition-colors ${
            !selectedIndustryUid
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-foreground hover:bg-secondary/80"
          }`}
        >
          Все отрасли ({bundles.length})
        </button>
        {industries.map((ind) => {
          const active = selectedIndustryUid === ind.uid;
          return (
            <button
              key={ind.uid}
              type="button"
              onClick={() => {
                haptic("selection");
                setIndustryUid(active ? null : ind.uid);
              }}
              className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-medium transition-colors ${
                active
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {ind.title}
            </button>
          );
        })}
      </div>

      {/* Переключатель масштаба бизнеса */}
      <div className="rounded-2xl bg-surface-card p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
        <p className="mb-2 text-xs font-medium text-text-secondary">
          Масштаб вашей компании (динамический расчёт сметы):
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {(Object.keys(TIER_LABELS) as ScaleTier[]).map((tier) => {
            const active = scaleTier === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => {
                  haptic("selection");
                  setScaleTier(tier);
                }}
                className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold transition-all ${
                  active
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary/80 text-text-secondary hover:text-foreground"
                }`}
              >
                {TIER_LABELS[tier].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Сетка карточек пакетных решений */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((bundle) => {
          const price = calcDisplayPrice(bundle.startPriceRub);
          return (
            <Link
              key={bundle.uid}
              href={`/solutions/${bundle.slug}`}
              className="group flex flex-col justify-between rounded-2xl bg-surface-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-transform active:scale-[0.98] dark:border dark:border-white/[0.08] dark:shadow-none"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">
                    <Sparkles className="h-3 w-3" />
                    Пакет {bundle.tier}
                  </span>
                  {bundle.lifecycleStage === "beta" && (
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                      Тренд 2026
                    </span>
                  )}
                </div>

                <h2 className="text-[17px] leading-[1.35] font-semibold tracking-[-0.014em] group-hover:text-primary">
                  {bundle.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-text-secondary">
                  {bundle.semanticSummary}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-border/50 pt-3 text-xs">
                  <div className="flex items-start gap-1.5 text-text-secondary">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>
                      <strong className="text-foreground">Результат:</strong> {bundle.artifact}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 text-text-secondary">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>
                      <strong className="text-foreground">KPI:</strong> {bundle.kpi}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3.5">
                <div>
                  <span className="block text-[11px] text-text-secondary">Стоимость под ключ</span>
                  <span className="text-[18px] font-bold tracking-tight">
                    от {price.toLocaleString("ru-RU")} ₽
                  </span>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
