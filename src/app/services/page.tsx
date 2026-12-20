import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { db } from "~/server/db";
import { DirectAnswerBox } from "~/components/seo/DirectAnswerBox";
import { JsonLdGraph } from "~/components/seo/JsonLdGraph";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Услуги и пакетные решения MIT3",
  description: "Каталог активных услуг и пакетных решений MIT3 с базовыми сроками и стоимостью.",
  alternates: {
    canonical: "https://mit3.ru/services",
  },
};

export default async function ServicesCatalogPage() {
  const [bundles, services] = await Promise.all([
    db.serviceBundle.findMany({ where: { status: "ACTIVE" }, orderBy: { uid: "asc" } }),
    db.serviceItem.findMany({ where: { status: "ACTIVE" }, orderBy: [{ level: "asc" }, { uid: "asc" }] }),
  ]);

  const lowestBundlePrice = bundles.length
    ? Math.min(...bundles.map((bundle) => bundle.basePriceRub))
    : null;
  const lowestServicePrice = services.length
    ? Math.min(...services.map((service) => service.basePriceRub))
    : null;
  const lowestCatalogPrice =
    lowestBundlePrice !== null && lowestServicePrice !== null
      ? Math.min(lowestBundlePrice, lowestServicePrice)
      : lowestBundlePrice ?? lowestServicePrice;
  const answer =
    bundles.length > 0 || services.length > 0
      ? `В каталоге доступны ${bundles.length} пакетных решений и ${services.length} отдельных услуг. Стоимость и сроки указаны в карточках для сравнения перед расчётом в конструкторе.`
      : "Активные услуги и пакетные решения сейчас отсутствуют в каталоге.";
  const faqs = [
    {
      question: "Какие услуги представлены в каталоге?",
      answer:
        services.length > 0
          ? `В каталоге представлены: ${services.map((service) => service.title).join(", ")}.`
          : "Сейчас в каталоге нет активных отдельных услуг.",
    },
    {
      question: "Какие пакетные решения доступны?",
      answer:
        bundles.length > 0
          ? `Доступны пакетные решения: ${bundles.map((bundle) => bundle.title).join(", ")}.`
          : "Сейчас активных пакетных решений нет.",
    },
    {
      question: "Как узнать итоговую стоимость?",
      answer:
        lowestBundlePrice !== null || lowestServicePrice !== null
          ? `Базовые цены указаны на карточках. Для расчёта с учётом выбранных работ используйте конструктор сметы.`
          : "Текущие активные предложения без базовой цены отсутствуют.",
    },
  ];

  return (
    <main data-density="storefront" className="min-h-screen bg-surface-base px-4 py-6 text-text-primary sm:px-8 sm:py-8">
      <JsonLdGraph
        bundle={{
          canonicalUrl: "https://mit3.ru/services",
          title: "Услуги и пакетные решения MIT3",
          description: answer,
          ...(lowestCatalogPrice !== null ? { startPriceRub: lowestCatalogPrice } : {}),
          faqs,
        }}
      />
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-6">
          <div>
            <Link href="/" className="text-xs font-semibold text-text-muted hover:text-text-primary">
              ← На главную MIT3
            </Link>
            <h1 className="mt-2 text-[length:var(--text-h1)] font-bold text-text-primary">
              Каталог услуг и пакетных решений
            </h1>
          </div>
          <Link
            href="/constructor"
            className="inline-flex min-h-[2.75rem] items-center rounded-full bg-accent-primary px-5 py-2.5 text-xs font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] hover:bg-accent-hover"
          >
            Собрать смету в конструкторе →
          </Link>
        </div>

        <DirectAnswerBox
          answer={answer}
          facts={[
            {
              label: "Пакетные решения",
              value: `${bundles.length}`,
            },
            {
              label: "Отдельные услуги",
              value: `${services.length}`,
            },
            {
              label: "Базовая цена",
              value:
                lowestCatalogPrice !== null
                  ? `от ${lowestCatalogPrice.toLocaleString("ru-RU")} ₽`
                  : "уточняется",
            },
          ]}
        />

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-text-primary">Пакетные решения под ключ</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bundles.map((bnd) => (
              <Link
                key={bnd.uid}
                href={`/solutions/${bnd.slug}`}
                className="virtual-unit-card flex flex-col justify-between rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-5 shadow-[var(--shadow-card-light)] transition hover:border-border-strong"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-[var(--radius-badge)] bg-surface-elevated px-2.5 py-0.5 text-[11px] font-bold text-text-primary">
                      {bnd.tierBadge}
                    </span>
                    <span className="tabular-price text-xs text-text-muted">SLA {bnd.slaDays} дн.</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-text-primary">{bnd.title}</h3>
                  <p className="mt-1 text-xs text-text-secondary">{bnd.subtitle}</p>
                </div>
                <div className="tabular-price mt-5 border-t border-border-hairline pt-3 text-sm font-extrabold text-text-primary">
                  от {bnd.basePriceRub.toLocaleString("ru-RU")} ₽
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-text-primary">Отдельные модули и работы</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((srv) => (
              <div
                key={srv.uid}
                className="flex items-center justify-between gap-4 rounded-[var(--radius-elevated)] border border-border-hairline bg-surface-card p-4"
              >
                <div>
                  <div className="font-bold text-text-primary">{srv.title}</div>
                  <div className="mt-0.5 text-xs text-text-secondary">
                    {srv.shortSummary} · Срок {srv.slaDays} дн.
                  </div>
                </div>
                <div className="tabular-price shrink-0 font-bold text-text-primary">
                  от {srv.basePriceRub.toLocaleString("ru-RU")} ₽
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
