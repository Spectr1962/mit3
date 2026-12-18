"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import {
  useClientContextStore,
  type ScaleTier,
  type InfraStage,
} from "~/store/use-client-context-store";
import { ResponsiveSheet } from "~/components/hig/ResponsiveSheet";
import { useHaptic } from "~/hooks/use-haptic";
import { api } from "~/trpc/react";

interface QualifierQuestion {
  id: string;
  text: string;
  options: string[];
}

interface NicheBridgeProps {
  industry: {
    uid: string;
    slug: string;
    title: string;
    complexityMultiplier: number;
    checkRange: string | null;
    complianceRules: string;
    mainPain: string;
    aiHookTitle: string | null;
    qualifierQuestions: unknown;
  };
  bundle: {
    uid: string;
    slug: string;
    title: string;
    artifact: string;
    kpi: string;
    passThroughCost: number;
    aiValueBase: number;
    requiredPrerequisiteUid: string | null;
  };
  bridge: {
    staticH1: string;
    directAnswerBlock: string;
    faqJson: unknown;
  };
}

const TIERS_BY_INDEX: ScaleTier[] = ["T1_Solo", "T2_Small", "T3_Mid", "T4_Enterprise"];
const TIER_INFO: Record<ScaleTier, { name: string; mult: number }> = {
  T1_Solo: { name: "T1 · Соло / частная практика", mult: 1.0 },
  T2_Small: { name: "T2 · Малый бизнес (3–10 чел.)", mult: 1.4 },
  T3_Mid: { name: "T3 · Средний бизнес (10–40 чел.)", mult: 2.2 },
  T4_Enterprise: { name: "T4 · Крупная сеть (40+ чел.)", mult: 3.5 },
};

export function NicheQualifierClient({ industry, bundle, bridge }: NicheBridgeProps) {
  const haptic = useHaptic();
  const { scaleTier, setScaleTier, infraStage, setInfraStage } = useClientContextStore();

  const questions = Array.isArray(industry.qualifierQuestions)
    ? (industry.qualifierQuestions as QualifierQuestion[])
    : [];
  const faqs = Array.isArray(bridge.faqJson)
    ? (bridge.faqJson as Array<{ q: string; a: string }>)
    : [];

  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [phone, setPhone] = React.useState("");
  const [name, setName] = React.useState("");
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);

  const createOrder = api.orders.create.useMutation({
    onSuccess: (res) => {
      haptic("success");
      setSubmittedId(res.id);
    },
  });

  const handleSelectOption = (qIndex: number, qId: string, optIndex: number) => {
    haptic("selection");
    setAnswers((prev) => ({ ...prev, [qId]: optIndex }));
    if (qIndex === 0) {
      const nextTier = TIERS_BY_INDEX[optIndex] ?? "T1_Solo";
      setScaleTier(nextTier);
    }
    if (qIndex === 1) {
      const nextInfra: InfraStage =
        optIndex === 0 ? "I0_Zero" : optIndex === 1 ? "I1_Basic" : "I2_CRM";
      setInfraStage(nextInfra);
    }
  };
  const mult = TIER_INFO[scaleTier].mult;
  const effectiveNicheMult = scaleTier === "T1_Solo" ? 1.0 : industry.complexityMultiplier;
  const bundlePrice = Math.max(
    25000,
    bundle.passThroughCost +
      Math.round((bundle.aiValueBase * mult * effectiveNicheMult) / 1000) * 1000,
  );

  const needsPrerequisite =
    infraStage === "I0_Zero" && Boolean(bundle.requiredPrerequisiteUid);
  const prerequisitePrice = needsPrerequisite ? 35000 : 0;
  const totalPrice = bundlePrice + prerequisitePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    const items = [
      {
        uid: bundle.uid,
        title: `${bundle.title} (${industry.title})`,
        price: bundlePrice,
        quantity: 1,
      },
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
      industryUid: industry.uid,
      items,
      totalAmountRub: totalPrice,
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-[calc(12px+env(safe-area-inset-top))] pb-28 md:px-8 md:pt-8">
      <div className="mb-5">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1 text-[16px] font-medium text-primary"
        >
          <ChevronLeft className="h-5 w-5" />
          <span>Витрина</span>
        </Link>
      </div>

      <div className="rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-6 dark:border dark:border-white/[0.08] dark:shadow-none">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Отраслевое решение · {industry.title}
        </span>
        <h1 className="mt-3 text-[1.625rem] leading-[2rem] font-bold tracking-[-0.02em] md:text-[2rem] md:leading-[2.4rem]">
          {bridge.staticH1}
        </h1>
        <p
          id="direct-answer-box"
          className="mt-3 rounded-xl bg-secondary/70 p-3.5 text-[15px] leading-relaxed text-foreground"
        >
          {bridge.directAnswerBlock}
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          <div>
            <p className="font-semibold text-foreground">Отраслевой комплаенс РФ (2026)</p>
            <p className="mt-0.5 text-muted-foreground">{industry.complianceRules}</p>
          </div>
        </div>
      </div>
      {questions.length > 0 && (
        <div className="mt-5 rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px] font-semibold">
              Быстрый расчёт под параметры вашей компании
            </h2>
            <span className="rounded-lg bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
              {TIER_INFO[scaleTier].name}
            </span>
          </div>

          <div className="mt-4 space-y-5">
            {questions.map((q, qIdx) => (
              <div key={q.id}>
                <p className="mb-2 text-[14px] font-medium">
                  {qIdx + 1}. {q.text}
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(qIdx, q.id, optIdx)}
                        className={`min-h-[44px] rounded-xl px-3.5 py-2 text-left text-xs font-medium transition-all ${
                          selected
                            ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                            : "bg-secondary/80 text-foreground hover:bg-secondary"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {needsPrerequisite && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div>
                <p className="font-semibold text-foreground">
                  Включён обязательный фундамент: Внедрение CRM (+35 000 ₽)
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  При отсутствии CRM система автоматически добавляет базовую настройку воронки
                  перед запуском AI-автоматизации.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {faqs.length > 0 && (
        <div className="mt-5 rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <h2 className="flex items-center gap-2 text-[17px] font-semibold">
            <HelpCircle className="h-4 w-4 text-primary" />
            <span>Частые вопросы по запуску в нише</span>
          </h2>
          <div className="mt-3 divide-y divide-border/50">
            {faqs.map((item) => (
              <div key={item.q} className="py-3 first:pt-1 last:pb-1">
                <p className="text-[14px] font-semibold">{item.q}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="fixed inset-x-0 bottom-[calc(49px+env(safe-area-inset-bottom))] z-30 border-t border-border/60 bg-background/85 px-4 py-3 backdrop-blur-xl md:bottom-0 md:left-64">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] text-muted-foreground">
              Смета для вашей ниши ({TIER_INFO[scaleTier].name.split("·")[0]?.trim()})
            </span>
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
            Запустить под ключ
          </button>
        </div>
      </div>

      <ResponsiveSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Запуск отраслевого решения"
        description={`${bridge.staticH1} · ${totalPrice.toLocaleString("ru-RU")} ₽`}
      >
        {submittedId ? (
          <div className="space-y-4 py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h3 className="text-lg font-bold">Заявка принята!</h3>
            <p className="text-sm text-muted-foreground">
              Номер сметы: <span className="font-mono font-semibold">{submittedId}</span>.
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
              className="min-h-[48px] w-full rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground"
            >
              {createOrder.isPending
                ? "Отправка..."
                : `Отправить заявку (${totalPrice.toLocaleString("ru-RU")} ₽)`}
            </button>
          </form>
        )}
      </ResponsiveSheet>
    </div>
  );
}
