import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

interface SharedReportPageProps {
  params: Promise<{ hash: string }>;
}

export default async function SharedReportPage({
  params,
}: SharedReportPageProps) {
  const { hash } = await params;

  if (!hash || hash.length !== 16) {
    notFound();
  }

  const record = await db.sharedReport.findUnique({
    where: { hash },
    select: {
      hash: true,
      domainNormalized: true,
      publicReportJson: true,
      expiresAt: true,
    },
  });

  if (!record || record.expiresAt < new Date()) {
    notFound();
  }

  const report = record.publicReportJson as {
    domain?: string;
    geoVisibilityScore?: number;
    searchReadinessScore?: number;
    summary?: string;
    topGaps?: string[];
  };

  return (
    <main className="bg-surface-base text-text-primary min-h-screen px-4 py-8 sm:py-12">
      <div className="border-border-hairline bg-surface-card mx-auto max-w-3xl rounded-[var(--radius-card)] border p-5 shadow-[var(--shadow-card-light)] sm:p-8">
        <div className="border-border-hairline flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="bg-surface-elevated text-text-secondary inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
              Снимок аудита GEO-Радар · Действителен до{" "}
              {record.expiresAt.toLocaleDateString("ru-RU")}
            </span>
            <h1 className="text-text-primary mt-2 text-2xl font-bold break-words">
              {record.domainNormalized}
            </h1>
          </div>
          <Link
            href="/tools/geo-radar"
            className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base inline-flex min-h-[2.75rem] w-full items-center justify-center rounded-[var(--radius-control)] border px-4 py-2 text-sm font-semibold sm:w-auto"
          >
            Проверить свой сайт так же
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="bg-status-warning-soft rounded-[var(--radius-elevated)] p-5">
            <div className="text-status-warning text-xs font-semibold uppercase">
              Индекс AI-видимости (GEO)
            </div>
            <div className="tabular-price text-text-primary mt-1 text-4xl font-extrabold">
              {report.geoVisibilityScore ?? 0}{" "}
              <span className="text-lg font-medium">/ 100</span>
            </div>
          </div>
          <div className="bg-status-info-soft rounded-[var(--radius-elevated)] p-5">
            <div className="text-status-info text-xs font-semibold uppercase">
              Поисковый фундамент (SEO/AEO)
            </div>
            <div className="tabular-price text-text-primary mt-1 text-4xl font-extrabold">
              {report.searchReadinessScore ?? 0}{" "}
              <span className="text-lg font-medium">/ 100</span>
            </div>
          </div>
        </div>

        <p className="text-text-secondary mt-5 text-sm leading-relaxed">
          {report.summary}
        </p>
        <p className="text-text-muted mt-2 text-xs">
          Публичная ссылка очищена от персональных данных.
        </p>

        <div className="mt-6">
          <h2 className="text-text-primary text-sm font-bold tracking-wide uppercase">
            Выявленные точки роста
          </h2>
          <ul className="mt-3 space-y-2.5">
            {(report.topGaps ?? []).map((gap, idx) => (
              <li
                key={idx}
                className="border-border-hairline bg-surface-elevated text-text-primary flex items-start gap-3 rounded-[var(--radius-control)] border px-4 py-3 text-sm"
              >
                <span className="bg-accent-primary text-text-inverse mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                  {idx + 1}
                </span>
                <span>{gap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border-hairline bg-surface-elevated mt-8 rounded-[var(--radius-card)] border p-6">
          <div className="text-text-primary text-lg font-bold">
            Готовы внедрить эти улучшения под ключ?
          </div>
          <p className="text-text-secondary mt-1 text-sm">
            Рассчитайте точную стоимость и сроки запуска под задачи вашего
            бизнеса в Конструкторе смет.
          </p>
          <Link
            href="/constructor"
            className="bg-accent-primary text-text-inverse hover:bg-accent-hover mt-4 inline-flex min-h-[2.75rem] w-full items-center justify-center rounded-[var(--radius-control)] px-5 py-2.5 text-sm font-semibold shadow-[var(--shadow-cta-glow)] sm:w-auto"
          >
            Рассчитать смету →
          </Link>
        </div>
      </div>
    </main>
  );
}
