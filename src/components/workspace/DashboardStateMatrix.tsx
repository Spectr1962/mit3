"use client";

import React from "react";

export type DashboardMode =
  "LEAD_PRE_SALE" | "ACTIVE_DELIVERY" | "LIVE_ANALYTICS";

export interface MilestoneViewItem {
  id: string;
  stepOrder: number;
  title: string;
  status: string;
  dueAt: Date | string | null;
}

export interface DashboardStateMatrixProps {
  mode: DashboardMode;
  companyName: string | null;
  upgradeCreditRub: number;
  isPaidActive: boolean;
  milestones: MilestoneViewItem[];
  onOpenConstructor: () => void;
  onOpenKnowledgeBase: () => void;
}

export function DashboardStateMatrix(props: DashboardStateMatrixProps) {
  if (props.mode === "LEAD_PRE_SALE") {
    return (
      <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
        <div className="border-border-hairline flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <span className="bg-status-warning-soft text-status-warning inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold">
              Этап 1 · Персональный план внедрения
            </span>
            <h2 className="text-text-primary mt-2 text-[length:var(--text-h2)] font-bold">
              {props.companyName ?? "Ваш кабинет роста MIT3"}
            </h2>
          </div>
          <button
            type="button"
            onClick={props.onOpenConstructor}
            className="bg-accent-primary text-text-inverse hover:bg-accent-hover min-h-[2.75rem] rounded-[var(--radius-control)] px-5 py-2.5 text-sm font-semibold shadow-[var(--shadow-cta-glow)] transition"
          >
            Перейти к расчёту и запуску
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="border-border-hairline bg-surface-elevated rounded-[var(--radius-elevated)] border p-4">
            <div className="text-text-muted text-xs font-semibold uppercase">
              Шаг 1 · Диагностика
            </div>
            <div className="text-text-primary mt-1 font-bold">
              Аудит спроса и AI-видимости
            </div>
            <p className="text-text-secondary mt-1 text-xs">
              Фиксация точек потерь в рекламе и расчёт предельной цены клиента
              (CAC / ROMI).
            </p>
          </div>
          <div className="border-border-hairline bg-surface-elevated rounded-[var(--radius-elevated)] border p-4">
            <div className="text-text-muted text-xs font-semibold uppercase">
              Шаг 2 · Фундамент
            </div>
            <div className="text-text-primary mt-1 font-bold">
              PWA-витрина и AI-агент 24/7
            </div>
            <p className="text-text-secondary mt-1 text-xs">
              Собственная база клиентов без комиссии маркетплейсов и мгновенная
              квалификация заявок.
            </p>
          </div>
          <div className="border-border-hairline bg-surface-elevated rounded-[var(--radius-elevated)] border p-4">
            <div className="text-text-muted text-xs font-semibold uppercase">
              Шаг 3 · Масштаб
            </div>
            <div className="text-text-primary mt-1 font-bold">
              Системный трафик и GEO/AEO
            </div>
            <p className="text-text-secondary mt-1 text-xs">
              Поток горячих заявок из поиска, Алисы, Яндекс Нейро и Telegram с
              прозрачной аналитикой.
            </p>
          </div>
        </div>
      </section>
    );
  }
  if (props.mode === "ACTIVE_DELIVERY") {
    return (
      <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
        <div className="border-border-hairline flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <span className="bg-status-info-soft text-status-info inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold">
              Этап 2 · Идёт сборка системы по SLA
            </span>
            <h2 className="text-text-primary mt-2 text-[length:var(--text-h2)] font-bold">
              Трекер выполнения работ
            </h2>
          </div>
          {props.isPaidActive && (
            <button
              type="button"
              onClick={props.onOpenKnowledgeBase}
              className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base min-h-[2.75rem] rounded-[var(--radius-control)] border px-4 py-2 text-xs font-semibold"
            >
              Загрузить прайсы для AI-бота
            </button>
          )}
        </div>

        <div className="mt-4 space-y-2.5">
          {props.milestones.map((m) => (
            <div
              key={m.id}
              className="border-border-hairline bg-surface-elevated flex items-center justify-between rounded-[var(--radius-elevated)] border px-4 py-3"
            >
              <div>
                <span className="tabular-price text-text-muted text-xs font-semibold">
                  Этап {m.stepOrder}
                </span>
                <div className="text-text-primary font-semibold">{m.title}</div>
              </div>
              <span className="bg-surface-card text-text-secondary rounded-[var(--radius-badge)] px-3 py-1 text-xs font-semibold">
                {m.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
      <div className="border-border-hairline flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <span className="bg-status-success-soft text-status-success inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold">
            Этап 3 · Боевая эксплуатация (Live Analytics)
          </span>
          <h2 className="text-text-primary mt-2 text-[length:var(--text-h2)] font-bold">
            Пульс продаж и AI-агентов
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {props.upgradeCreditRub > 0 && (
            <span className="tabular-price bg-status-warning-soft text-status-warning rounded-[var(--radius-control)] px-3 py-2 text-xs font-semibold">
              Upgrade Credit: {props.upgradeCreditRub.toLocaleString("ru-RU")} ₽
            </span>
          )}
          <button
            type="button"
            onClick={props.onOpenKnowledgeBase}
            className="bg-accent-primary text-text-inverse hover:bg-accent-hover min-h-[2.75rem] rounded-[var(--radius-control)] px-4 py-2 text-xs font-semibold"
          >
            База знаний RAG
          </button>
        </div>
      </div>
    </section>
  );
}
