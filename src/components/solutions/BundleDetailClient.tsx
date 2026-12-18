"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Share2,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  useClientContextStore,
  type ScaleTier,
  type InfraStage,
} from "~/store/use-client-context-store";
import { ResponsiveSheet } from "~/components/hig/ResponsiveSheet";
import { useHaptic } from "~/hooks/use-haptic";
import { api } from "~/trpc/react";

interface BundleDetailProps {
  bundle: {
    uid: string;
    slug: string;
    title: string;
    semanticSummary: string;
    artifact: string;
    kpi: string;
    tier: string;
    passThroughCost: number;
    aiValueBase: number;
    startPriceRub: number;
    requiredPrerequisiteUid: string | null;
    includesUids: string[];
    negativeKeywords: string[];
    clientPrecondition: string;
    externalCosts: string;
    pwaRetentionHook: string;
  };
}

const SCALE_MULT: Record<ScaleTier, { label: string; mult: number }> = {
  T1_Solo: { label: "Соло (1–2 чел.)", mult: 1.0 },
  T2_Small: { label: "Малый (3–10)", mult: 1.4 },
  T3_Mid: { label: "Средний (10–40)", mult: 2.2 },
  T4_Enterprise: { label: "Сеть (40+)", mult: 3.5 },
};

const INFRA_LABELS: Record<InfraStage, string> = {
  I0_Zero: "Нет CRM / сайта",
  I1_Basic: "Есть сайт, без CRM",
  I2_CRM: "Настроенная CRM",
  I3_Enterprise: "CRM + 1С / Сквозная",
};

export function BundleDetailClient({ bundle }: BundleDetailProps) {
  const haptic = useHaptic();
  const { scaleTier, setScaleTier, infraStage, setInfraStage, addRecentSlug } =
    useClientContextStore();

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [phone, setPhone] = React.useState("");
  const [name, setName] = React.useState("");
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);

  React.useEffect(() => {
    addRecentSlug(bundle.slug);
  }, [bundle.slug, addRecentSlug]);

  const createOrder = api.orders.create.useMutation({
    onSuccess: (res) => {
      haptic("success");
      setSubmittedId(res.id);
    },
  });

  const mult = SCALE_MULT[scaleTier].mult;
  const nicheMult = scaleTier === "T1_Solo" ? 1.0 : 1.15;
  const bundlePrice = Math.max(
    25000,
    bundle.passThroughCost + Math.round((bundle.aiValueBase * mult * nicheMult) / 1000) * 1000,
  );

  const needsPrerequisite =
    infraStage === "I0_Zero" && Boolean(bundle.requiredPrerequisiteUid);
  const prerequisitePrice = needsPrerequisite ? 35000 : 0;
  const totalPrice = bundlePrice + prerequisitePrice;

  const handleShare = async () => {
    haptic("light");
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: bundle.title, url });
        return;
      } catch {
        // Fallback
      }
    }
    await navigator.clipboard.writeText(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    const params = new URLSearchParams(window.location.search);
    const attributionJson: Record<string, string> = {};
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "yclid"]) {
      const val = params.get(key);
      if (val) attributionJson[key] = val;
    }

    const items = [
      { uid: bundle.uid, title: bundle.title, price: bundlePrice, quantity: 1 },
      ...(needsPrerequisite && bundle.requiredPrerequisiteUid
        ? [
            {
              uid: bundle.requiredPrerequisiteUid,
              title: "Внедрение и настройка CRM (обязательная база для запуска)",
              price: prerequisitePrice,
              quantity: 1,
              isAutoAddedPrerequisite: true,
            },
          ]
        : []),
    ];

    createOrder.mutate({
      clientName: name.trim() || undefined,
      clientPhone: phone.trim(),
      scaleTier,
      infraStage,
      items,
      totalAmountRub: totalPrice,
      attributionJson,
    });
  };
  return (
    <div className="mx-auto max-w-4xl px-4 pt-[calc(12px+env(safe-area-inset-top))] pb-28 md:px-8 md:pt-8">
      <div className="mb-5 flex items-center justify-between">
        <Link
          href="/solutions"
          className="inline-flex min-h-[44px] items-center gap-1 text-[16px] font-medium text-primary"
        >
          <ChevronLeft className="h-5 w-5" />
          <span>Решения</span>
        </Link>
        <button
          type="button"
          onClick={handleShare}
          aria-label="Поделиться"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary transition-transform active:scale-95"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      <div className="rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-6 dark:border dark:border-white/[0.08] dark:shadow-none">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Пакетное решение · Tier {bundle.tier}
        </span>
        <h1 className="mt-3 text-[1.75rem] leading-[2.125rem] font-bold tracking-[-0.021em]">
          {bundle.title}
        </h1>
        <p
          id="direct-answer-box"
          className="mt-3 rounded-xl bg-secondary/70 p-3.5 text-[15px] leading-relaxed text-foreground"
        >
          {bundle.semanticSummary}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-secondary/50 p-3.5">
            <span className="text-xs font-medium text-muted-foreground">Итоговый артефакт</span>
            <p className="mt-1 text-[14px] font-semibold">{bundle.artifact}</p>
          </div>
          <div className="rounded-xl bg-secondary/50 p-3.5">
            <span className="text-xs font-medium text-muted-foreground">Целевой KPI</span>
            <p className="mt-1 text-[14px] font-semibold">{bundle.kpi}</p>
          </div>
          <div className="rounded-xl bg-secondary/50 p-3.5">
            <span className="text-xs font-medium text-muted-foreground">Условие старта</span>
            <p className="mt-1 text-[14px]">{bundle.clientPrecondition}</p>
          </div>
          <div className="rounded-xl bg-secondary/50 p-3.5">
            <span className="text-xs font-medium text-muted-foreground">Внешние бюджеты</span>
            <p className="mt-1 text-[14px]">{bundle.externalCosts}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
        <h2 className="text-[17px] font-semibold">Расчёт под ваш масштаб и инфраструктуру</h2>

        <div className="mt-3">
          <p className="mb-2 text-xs font-medium text-muted-foreground">1. Масштаб бизнеса:</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(SCALE_MULT) as ScaleTier[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  haptic("selection");
                  setScaleTier(t);
                }}
                className={`min-h-[40px] rounded-xl px-2.5 text-xs font-semibold transition-all ${
                  scaleTier === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {SCALE_MULT[t].label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            2. Текущая цифровая инфраструктура:
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(INFRA_LABELS) as InfraStage[]).map((inf) => (
              <button
                key={inf}
                type="button"
                onClick={() => {
                  haptic("selection");
                  setInfraStage(inf);
                }}
                className={`min-h-[40px] rounded-xl px-2.5 text-xs font-semibold transition-all ${
                  infraStage === inf
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {INFRA_LABELS[inf]}
              </button>
            ))}
          </div>
        </div>

        {needsPrerequisite && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <div>
              <p className="font-semibold text-foreground">
                Автоматически добавлен обязательный фундамент: Внедрение CRM (+35 000 ₽)
              </p>
              <p className="mt-0.5 text-muted-foreground">
                По стандарту MIT3 внедрение AI-консультанта без настроенной CRM невозможно —
                система автоматически включила базовую настройку CRM в смету.
              </p>
            </div>
          </div>
        )}
      </div>
      {bundle.negativeKeywords.length > 0 && (
        <div className="mt-5 rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold">
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
            <span>Что строго НЕ входит в этот пакет</span>
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-[13px] text-muted-foreground">
            {bundle.negativeKeywords.map((kw) => (
              <li key={kw} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
                <span>{kw}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-[calc(49px+env(safe-area-inset-bottom))] z-30 border-t border-border/60 bg-background/85 px-4 py-3 backdrop-blur-xl md:bottom-0 md:left-64">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] text-muted-foreground">Итоговая смета</span>
            <span className="text-[19px] font-bold tracking-tight">
              {totalPrice.toLocaleString("ru-RU")} ₽
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              haptic("medium");
              setSubmittedId(null);
              setSheetOpen(true);
            }}
            className="min-h-[48px] rounded-xl bg-primary px-6 text-[15px] font-semibold text-primary-foreground shadow-sm transition-transform active:scale-95"
          >
            Запустить решение
          </button>
        </div>
      </div>

      <ResponsiveSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Запуск решения"
        description={`${bundle.title} · ${totalPrice.toLocaleString("ru-RU")} ₽`}
      >
        {submittedId ? (
          <div className="space-y-4 py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h3 className="text-lg font-bold">Заявка принята!</h3>
            <p className="text-sm text-muted-foreground">
              Номер сметы: <span className="font-mono font-semibold">{submittedId}</span>. Мы
              свяжемся с вами в ближайшее время для старта работ.
            </p>
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="min-h-[44px] w-full rounded-xl bg-primary font-semibold text-primary-foreground"
            >
              Готово
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Ваше имя
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Игорь"
                className="h-11 w-full rounded-xl bg-secondary/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Телефон или Telegram для связи *
              </label>
              <input
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (999) 000-00-00"
                className="h-11 w-full rounded-xl bg-secondary/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              disabled={createOrder.isPending}
              className="min-h-[48px] w-full rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground transition-transform active:scale-95 disabled:opacity-60"
            >
              {createOrder.isPending
                ? "Сохраняем смету..."
                : `Отправить заявку (${totalPrice.toLocaleString("ru-RU")} ₽)`}
            </button>
          </form>
        )}
      </ResponsiveSheet>
    </div>
  );
}
