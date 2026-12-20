import React from "react";
import Link from "next/link";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export default async function SolutionsCatalogPage() {
  const bundles = await db.serviceBundle.findMany({
    where: { status: "ACTIVE" },
    orderBy: { uid: "asc" },
  });

  return (
    <main data-density="storefront" className="min-h-screen bg-surface-base px-4 py-6 text-text-primary sm:px-8 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[length:var(--text-h1)] font-bold text-text-primary">Пакетные решения под ключ</h1>
          <Link
            href="/constructor"
            className="inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] bg-accent-primary px-5 py-2.5 text-xs font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] hover:bg-accent-hover"
          >
            Собрать смету в конструкторе →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {bundles.map((b) => (
            <div
              key={b.uid}
              className="virtual-unit-card flex flex-col justify-between rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 shadow-[var(--shadow-card-light)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-[var(--radius-badge)] bg-surface-elevated px-2.5 py-0.5 text-xs font-bold text-text-primary">
                    {b.tierBadge}
                  </span>
                  <span className="tabular-price text-xs text-text-muted">Срок {b.slaDays} раб. дн.</span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-text-primary">{b.title}</h2>
                <p className="mt-1.5 text-sm text-text-secondary">{b.subtitle}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border-hairline pt-4">
                <div className="tabular-price text-base font-extrabold text-text-primary">
                  от {b.basePriceRub.toLocaleString("ru-RU")} ₽
                </div>
                <Link
                  href={`/solutions/${b.slug}`}
                  className="inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-4 py-2 text-xs font-semibold text-text-primary hover:bg-surface-base"
                >
                  Подробнее →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
