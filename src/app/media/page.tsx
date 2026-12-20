import React from "react";
import Link from "next/link";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export default async function MediaCasesPage() {
  const cases = await db.mediaCase.findMany({
    where: { status: "ACTIVE" },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <main data-density="editorial" className="min-h-screen bg-surface-base px-4 py-6 text-text-primary sm:px-8 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[length:var(--text-h1)] font-bold text-text-primary">
              Кейсы и исследования (Было → Стало)
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Реальные цифры внедрения PWA-витрин, AI-агентов и GEO/AEO-оптимизации в бизнесе РФ.
            </p>
          </div>
          <Link
            href="/tools/geo-radar"
            className="inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] bg-accent-primary px-5 py-2.5 text-xs font-semibold text-text-inverse hover:bg-accent-hover"
          >
            Проверить свой сайт в GEO-Радаре →
          </Link>
        </div>

        {cases.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-8 text-center">
            <h2 className="text-base font-bold text-text-primary">Публикации кейсов проходят верификацию цифр</h2>
            <p className="mt-1 text-xs text-text-secondary">
              Вы можете уже сейчас запустить бесплатную диагностику вашего домена или рассчитать смету внедрения.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                href="/constructor"
                className="rounded-[var(--radius-control)] bg-accent-primary px-5 py-2.5 text-xs font-semibold text-text-inverse"
              >
                Перейти в Конструктор
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {cases.map((c) => (
              <article
                key={c.id}
                className="rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 shadow-[var(--shadow-card-light)]"
              >
                <span className="rounded-[var(--radius-badge)] bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-primary">
                  {c.industryLabel}
                </span>
                <h2 className="mt-3 text-lg font-bold text-text-primary">{c.title}</h2>
                <p className="mt-2 text-sm text-text-secondary">{c.summaryMd}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
