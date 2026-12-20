import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "~/server/db";
import {
  canonicalUrl as buildCanonicalUrl,
  evaluateComplianceAndQuality,
  getNicheSolutionFullSlug,
  getNicheSolutionPath,
  getValidFaqEntries,
} from "~/server/domain/seo-geo";
import { DirectAnswerBox } from "~/components/seo/DirectAnswerBox";
import { JsonLdGraph } from "~/components/seo/JsonLdGraph";

export const dynamic = "force-dynamic";

interface SolutionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SolutionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const nicheFullSlug = getNicheSolutionFullSlug(slug);

  if (nicheFullSlug) {
    const nichePage = await db.nicheSolutionPage.findUnique({
      where: { fullSlug: nicheFullSlug },
      include: {
        industry: { select: { macroSector: { select: { uid: true } } } },
        bundle: { select: { status: true } },
      },
    });

    if (nichePage) {
      const canonicalPath = getNicheSolutionPath(nichePage.fullSlug);
      const verdict = evaluateComplianceAndQuality({
        macroSectorUid: nichePage.industry.macroSector.uid,
        h1Title: nichePage.h1Title,
        directAnswerBox: nichePage.directAnswerBox,
        faqList: nichePage.faqJson,
      });

      if (
        nichePage.dripStatus !== "PUBLISHED" ||
        nichePage.bundle.status !== "ACTIVE" ||
        !canonicalPath ||
        !verdict.passed
      ) {
        return { robots: { index: false, follow: false } };
      }

      return {
        title: nichePage.h1Title,
        description: nichePage.directAnswerBox,
        alternates: { canonical: buildCanonicalUrl(canonicalPath) },
      };
    }
  }

  const bundle = await db.serviceBundle.findUnique({
    where: { slug },
  });

  if (!bundle || bundle.status !== "ACTIVE") {
    return {};
  }

  const canonicalUrl = `https://mit3.ru/solutions/${encodeURIComponent(bundle.slug)}`;
  return {
    title: bundle.title,
    description: bundle.subtitle,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: SolutionDetailPageProps) {
  const { slug } = await params;
  const nicheFullSlug = getNicheSolutionFullSlug(slug);

  if (nicheFullSlug) {
    const nichePage = await db.nicheSolutionPage.findUnique({
      where: { fullSlug: nicheFullSlug },
      include: {
        industry: {
          select: {
            name: true,
            macroSector: { select: { uid: true } },
          },
        },
        bundle: {
          include: {
            items: {
              include: { service: true },
              orderBy: { sortOrder: "asc" },
            },
          },
        },
      },
    });

    if (nichePage) {
      const canonicalPath = getNicheSolutionPath(nichePage.fullSlug);
      const faqEntries = getValidFaqEntries(nichePage.faqJson);
      const verdict = evaluateComplianceAndQuality({
        macroSectorUid: nichePage.industry.macroSector.uid,
        h1Title: nichePage.h1Title,
        directAnswerBox: nichePage.directAnswerBox,
        faqList: nichePage.faqJson,
      });

      if (
        nichePage.dripStatus !== "PUBLISHED" ||
        nichePage.bundle.status !== "ACTIVE" ||
        !canonicalPath ||
        !verdict.passed
      ) {
        notFound();
      }

      const canonical = buildCanonicalUrl(canonicalPath);
      const faqs = faqEntries.map((faq) => ({
        question: faq.q,
        answer: faq.a,
      }));

      return (
        <main
          data-density="storefront"
          className="bg-surface-base text-text-primary min-h-screen px-4 py-6 sm:px-8 sm:py-8"
        >
          <JsonLdGraph
            bundle={{
              canonicalUrl: canonical,
              title: nichePage.h1Title,
              description: nichePage.directAnswerBox,
              startPriceRub: nichePage.bundle.basePriceRub,
              updatedAt: nichePage.updatedAt,
              faqs,
            }}
          />
          <div className="border-border-hairline bg-surface-card mx-auto max-w-3xl space-y-6 rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)] sm:p-8">
            <div className="border-border-hairline border-b pb-5">
              <Link
                href="/solutions"
                className="text-text-muted hover:text-text-primary text-xs font-semibold"
              >
                ← Все пакетные решения
              </Link>
              <h1 className="text-text-primary mt-3 text-[length:var(--text-h1)] font-bold">
                {nichePage.h1Title}
              </h1>
              <p className="text-text-secondary mt-2 text-sm">
                Решение для отрасли «{nichePage.industry.name}»
              </p>
            </div>

            <DirectAnswerBox
              answer={nichePage.directAnswerBox}
              facts={[
                {
                  label: "Базовая стоимость",
                  value: `от ${nichePage.bundle.basePriceRub.toLocaleString("ru-RU")} ₽`,
                },
                {
                  label: "Срок запуска",
                  value: `${nichePage.bundle.slaDays} раб. дн.`,
                },
                {
                  label: "Работ в пакете",
                  value: `${nichePage.bundle.items.length}`,
                },
              ]}
            />

            <section className="space-y-3">
              <h2 className="text-text-primary text-sm font-bold">
                Что входит в решение
              </h2>
              <ul className="space-y-2">
                {nichePage.bundle.items.map((item) => (
                  <li
                    key={item.id}
                    className="border-border-hairline bg-surface-elevated rounded-[var(--radius-elevated)] border px-4 py-3"
                  >
                    <p className="text-text-primary font-semibold">
                      {item.service.title}
                    </p>
                    <p className="text-text-secondary mt-1 text-xs">
                      {item.service.deliverableText}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-text-primary text-sm font-bold">
                Частые вопросы
              </h2>
              <dl className="space-y-3">
                {faqEntries.map((faq) => (
                  <div key={faq.q}>
                    <dt className="text-text-primary font-semibold">{faq.q}</dt>
                    <dd className="text-text-secondary mt-1 text-sm">
                      {faq.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </main>
      );
    }
  }

  const bundle = await db.serviceBundle.findUnique({
    where: { slug },
    include: {
      items: {
        include: { service: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!bundle || bundle.status !== "ACTIVE") {
    notFound();
  }

  const canonicalUrl = `https://mit3.ru/solutions/${encodeURIComponent(bundle.slug)}`;
  const includedDeliverables = bundle.items.map(
    (item) => item.service.deliverableText,
  );
  const answer = `${bundle.title}: ${bundle.subtitle}. Пакет включает ${bundle.items.length} работ, базовая стоимость — от ${bundle.basePriceRub.toLocaleString("ru-RU")} ₽, срок запуска — ${bundle.slaDays} раб. дн.`;
  const faqs = [
    {
      question: "Что входит в пакет?",
      answer:
        includedDeliverables.length > 0
          ? `В пакет входят: ${includedDeliverables.join("; ")}.`
          : "Состав работ не указан.",
    },
    {
      question: "Сколько стоит пакет?",
      answer: `Базовая стоимость пакета — от ${bundle.basePriceRub.toLocaleString("ru-RU")} ₽.`,
    },
    {
      question: "Какой срок запуска пакета?",
      answer: `Базовый срок запуска указан как ${bundle.slaDays} рабочих дней.`,
    },
  ];

  return (
    <main
      data-density="storefront"
      className="bg-surface-base text-text-primary min-h-screen px-4 py-6 sm:px-8 sm:py-8"
    >
      <JsonLdGraph
        bundle={{
          canonicalUrl,
          title: bundle.title,
          description: answer,
          startPriceRub: bundle.basePriceRub,
          updatedAt: bundle.updatedAt,
          faqs,
        }}
      />
      <div className="border-border-hairline bg-surface-card mx-auto max-w-3xl rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)] sm:p-8">
        <div className="border-border-hairline border-b pb-5">
          <Link
            href="/solutions"
            className="text-text-muted hover:text-text-primary text-xs font-semibold"
          >
            ← Все пакетные решения
          </Link>
          <div className="mt-3 flex items-center gap-2">
            <span className="bg-surface-elevated text-text-primary rounded-[var(--radius-badge)] px-2.5 py-0.5 text-xs font-bold">
              {bundle.tierBadge}
            </span>
            <span className="tabular-price text-text-muted text-xs">
              Срок запуска: {bundle.slaDays} раб. дн.
            </span>
          </div>
          <h1 className="text-text-primary mt-2 text-[length:var(--text-h1)] font-bold">
            {bundle.title}
          </h1>
        </div>

        <p className="text-text-secondary mt-4 text-sm leading-relaxed">
          {bundle.subtitle}
        </p>

        <DirectAnswerBox
          answer={answer}
          facts={[
            {
              label: "Базовая стоимость",
              value: `от ${bundle.basePriceRub.toLocaleString("ru-RU")} ₽`,
            },
            {
              label: "Срок запуска",
              value: `${bundle.slaDays} раб. дн.`,
            },
            {
              label: "Работ в пакете",
              value: `${bundle.items.length}`,
            },
          ]}
        />

        <div className="mt-6">
          <h2 className="text-text-muted text-xs font-bold tracking-wide uppercase">
            Что входит в пакет под ключ
          </h2>
          <ul className="mt-3 space-y-2.5">
            {bundle.items.map((item) => (
              <li
                key={item.id}
                className="border-border-hairline bg-surface-elevated flex items-start justify-between gap-4 rounded-[var(--radius-elevated)] border px-4 py-3 text-sm"
              >
                <div>
                  <div className="text-text-primary font-semibold">
                    {item.service.title}
                  </div>
                  <div className="text-text-secondary text-xs">
                    {item.service.deliverableText}
                  </div>
                </div>
                <span className="bg-status-success-soft text-status-success shrink-0 rounded-[var(--radius-badge)] px-2.5 py-1 text-xs font-semibold">
                  Включено
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border-hairline bg-surface-elevated mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-elevated)] border p-6">
          <div>
            <div className="text-text-muted text-xs">
              Базовая стоимость пакета
            </div>
            <div className="tabular-price text-text-primary text-2xl font-extrabold">
              от {bundle.basePriceRub.toLocaleString("ru-RU")} ₽
            </div>
          </div>
          <Link
            href="/constructor"
            className="bg-accent-primary text-text-inverse hover:bg-accent-hover inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-5 py-3 text-sm font-semibold shadow-[var(--shadow-cta-glow)]"
          >
            Рассчитать под свой масштаб →
          </Link>
        </div>
      </div>
    </main>
  );
}
