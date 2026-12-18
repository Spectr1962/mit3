"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, Send, Sparkles, ArrowUpRight, FileText, TrendingUp } from "lucide-react";
import { useHaptic } from "~/hooks/use-haptic";

interface IndustryDemoItem {
  uid: string;
  title: string;
  aiHookTitle: string | null;
  checkRange: string | null;
  marginRange: string | null;
  mainPain: string;
}

const CASE_STUDIES = [
  {
    id: "case-stroika-rag",
    tag: "Строительство · bnd_005",
    title: "Как AI-сметчик в Telegram снизил долю пустых звонков на 62% в загородном строительстве",
    metric: "−62% пустых звонков · Ответ за 8 сек.",
    summary:
      "Внедрили RAG-агента на базе прайсов и типовых проектов каркасных домов с автопередачей расчёта и контакта в amoCRM.",
    targetSlug: "ai-konsultant-rag-i-avtomatizaciya-crm",
  },
  {
    id: "case-med-reanimaciya",
    tag: "Медицина · bnd_004",
    title: "Реанимация Яндекс Директ и сайта стоматологии: снижение CPL с 4 800 ₽ до 2 150 ₽ за 14 дней",
    metric: "CPL −55% · Конверсия сайта +2.4 п.п.",
    summary:
      "Убрали нецелевые ключи, пересобрали первый экран под имплантацию по 24-ФЗ и подключили вечернюю запись через бота.",
    targetSlug: "reanimaciya-reklamy-i-konversii",
  },
  {
    id: "case-it-geo",
    tag: "IT / SaaS · bnd_008",
    title: "Выход B2B SaaS-платформы в ТОП-3 рекомендаций Яндекс Нейро, Алисы и ChatGPT за 3 недели",
    metric: "Share of Model: 48% целевых промптов",
    summary:
      "Провели аудит галлюцинаций нейросетей, внедрили JSON-LD @graph и подготовили фактологические блоки с метриками.",
    targetSlug: "ai-vidimost-brenda-geo-start",
  },
];

export function MediaHubClient({ industries }: { industries: IndustryDemoItem[] }) {
  const haptic = useHaptic();
  const [tab, setTab] = React.useState<"all" | "cases" | "demo">("all");
  const [selectedIndustry, setSelectedIndustry] = React.useState(
    industries[0]?.uid ?? "ind_dom_01",
  );
  const [prompt, setPrompt] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [reply, setReply] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const currentInd = industries.find((i) => i.uid === selectedIndustry) ?? industries[0];

  const handleRunDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    haptic("medium");
    setLoading(true);
    setError(null);
    setReply(null);

    try {
      const res = await fetch("/api/demo-hook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industryUid: selectedIndustry,
          userInput: prompt.trim(),
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Ошибка демо-режима");
      } else {
        haptic("success");
        setReply(data.reply ?? null);
      }
    } catch {
      setError("Ошибка соединения с сервером");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      <div className="grid h-9 max-w-md grid-cols-3 rounded-[10px] bg-secondary/80 p-1">
        {(
          [
            { id: "all", label: "Все материалы" },
            { id: "cases", label: "Кейсы" },
            { id: "demo", label: "AI-стенд" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              haptic("selection");
              setTab(t.id);
            }}
            className={`rounded-[8px] text-[13px] transition-all ${
              tab === t.id
                ? "bg-card font-semibold text-foreground shadow-xs dark:bg-muted"
                : "font-medium text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(tab === "all" || tab === "demo") && (
        <section className="rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <div className="flex items-center gap-2 text-primary">
            <Bot className="h-5 w-5" />
            <span className="text-xs font-semibold tracking-wide uppercase">
              Интерактивный AI-стенд (Niche AI Hook)
            </span>
          </div>
          <h2 className="mt-2 text-[19px] font-bold tracking-tight">
            Протестируйте отраслевого AI-консультанта на вашей задаче
          </h2>
          <p className="mt-1 text-[14px] text-muted-foreground">
            Выберите нишу и опишите задачу клиента (до 300 символов) — система покажет
            сценарий квалификации, требования комплаенса РФ и состав пакета.
          </p>

          <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
            {industries.map((ind) => (
              <button
                key={ind.uid}
                type="button"
                onClick={() => {
                  haptic("selection");
                  setSelectedIndustry(ind.uid);
                  setReply(null);
                  setError(null);
                }}
                className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-medium transition-colors ${
                  selectedIndustry === ind.uid
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {ind.title.split(",")[0]}
              </button>
            ))}
          </div>

          {currentInd?.aiHookTitle && (
            <div className="mt-3 rounded-xl bg-secondary/60 p-3 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Сценарий ниши: </span>
              {currentInd.aiHookTitle}
            </div>
          )}

          <form onSubmit={handleRunDemo} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              maxLength={300}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Например: рассчитать смету каркасного дома 120 м²..."
              className="h-11 flex-1 rounded-xl bg-secondary/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={loading || prompt.trim().length < 3}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-transform active:scale-95 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span>{loading ? "Анализ..." : "Запустить демо"}</span>
            </button>
          </form>

          {error && (
            <p className="mt-3 rounded-xl bg-destructive/10 p-3 text-xs font-medium text-destructive">
              {error}
            </p>
          )}

          {reply && (
            <div className="mt-4 space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-[14px] leading-relaxed whitespace-pre-line">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ответ отраслевого AI-ассистента MIT3</span>
              </div>
              <p>{reply}</p>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Перейти к рекомендованным решениям <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </section>
      )}
      {(tab === "all" || tab === "cases") && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="flex flex-col justify-between rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary">
                  <span className="inline-flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5" />
                    {cs.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[16px] leading-snug font-bold">{cs.title}</h3>
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold">
                  <TrendingUp className="h-3.5 w-3.5 text-primary" />
                  <span>{cs.metric}</span>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                  {cs.summary}
                </p>
              </div>

              <div className="mt-4 border-t border-border/50 pt-3">
                <Link
                  href={`/solutions/${cs.targetSlug}`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary"
                >
                  <span>Применить в своём проекте</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
