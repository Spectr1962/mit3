import React from "react";
import Link from "next/link";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [bundles, industries] = await Promise.all([
    db.serviceBundle.findMany({
      where: { status: "ACTIVE" },
      orderBy: { uid: "asc" },
      take: 4,
    }),
    db.industryNode.findMany({
      where: { status: "ACTIVE" },
      orderBy: { name: "asc" },
      take: 6,
    }),
  ]);

  return (
    <main data-density="storefront" className="min-h-screen bg-surface-base px-4 py-6 text-text-primary sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1440px] space-y-10">
        <section className="rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 shadow-[var(--shadow-card-light)] sm:p-10">
          <span className="inline-flex items-center rounded-full bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-primary">
            PWA-экосистемы · AI-агенты · GEO / AEO
          </span>
          <h1 className="mt-4 max-w-3xl text-[length:var(--text-display)] font-extrabold leading-[1.15] tracking-[-0.025em] text-text-primary">
            Выведите бизнес из зависимости от маркетплейсов и перегретой рекламы
          </h1>
          <p className="mt-4 max-w-2xl text-[length:var(--text-body)] text-text-secondary">
            Запускаем собственную витрину, AI-консультантов на базе ваших прайсов и системный поток заявок с
            прозрачным контролем этапов и SLA в личном кабинете.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tools/geo-radar"
              className="inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] bg-accent-primary px-6 py-3 text-sm font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] transition hover:bg-accent-hover"
            >
              Бесплатный GEO-Радар сайта →
            </Link>
            <Link
              href="/constructor"
              className="inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-6 py-3 text-sm font-semibold text-text-primary transition hover:bg-surface-base"
            >
              Рассчитать смету в конструкторе
            </Link>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[length:var(--text-h2)] font-bold text-text-primary">Готовые пакетные решения</h2>
            <Link href="/constructor" className="text-xs font-semibold text-accent-primary hover:underline">
              Все 8 пакетов в конструкторе →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bundles.map((b) => (
              <Link
                key={b.uid}
                href={`/solutions/${b.slug}`}
                className="virtual-unit-card flex flex-col justify-between rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-5 shadow-[var(--shadow-card-light)] transition hover:border-accent-primary"
              >
                <div>
                  <span className="rounded-[var(--radius-badge)] bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold text-text-primary">
                    {b.tierBadge}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-text-primary">{b.title}</h3>
                  <p className="mt-1 text-[length:var(--text-caption)] text-text-secondary">{b.subtitle}</p>
                </div>
                <div className="mt-4 border-t border-border-hairline pt-3">
                  <div className="tabular-price text-sm font-extrabold text-text-primary">
                    от {b.basePriceRub.toLocaleString("ru-RU")} ₽
                  </div>
                  <div className="text-[length:var(--text-micro)] text-text-muted">
                    Срок запуска: {b.slaDays} раб. дн.
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 shadow-[var(--shadow-card-light)]">
          <h2 className="text-[length:var(--text-h2)] font-bold text-text-primary">Отраслевые AI-сценарии</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <div
                key={ind.uid}
                className="rounded-[var(--radius-elevated)] border border-border-hairline bg-surface-elevated p-4"
              >
                <div className="font-bold text-text-primary">{ind.name}</div>
                <div className="mt-1 text-xs font-semibold text-accent-primary">
                  {ind.aiHookTitle ?? "AI-ассистент 24/7"}
                </div>
                <div className="mt-1 text-[length:var(--text-micro)] text-text-muted">
                  Средний чек ниши: {ind.avgCheckLabel ?? "от 100 тыс. ₽"}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
