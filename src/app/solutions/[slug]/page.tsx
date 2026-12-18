import { type Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { api } from "~/trpc/server";
import { Breadcrumbs } from "~/components/shared/Breadcrumbs";

function formatRubFromKopecks(kopecks: number | null | undefined): string {
  if (kopecks == null) return "Индивидуальный расчёт";
  return `от ${Math.round(kopecks / 100).toLocaleString("ru-RU")} ₽`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await api.taxonomy.getBySlug({ slug });
  if (!result) return { title: "Решение не найдено" };

  const { node } = result;
  return {
    title: node.seo_title ?? `${node.title} — заказать решение | MIT3`,
    description: node.seo_description ?? node.semantic_summary,
    robots: node.no_index ? { index: false, follow: true } : undefined,
    openGraph: node.og_image ? { images: [node.og_image] } : undefined,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await api.taxonomy.getBySlug({ slug });
  if (!result) notFound();

  if (result.redirectToSlug) {
    permanentRedirect(`/solutions/${result.redirectToSlug}`);
  }

  const { node, prerequisites, upsells, bundleIncludes } = result;
  const baseUrl = process.env.NEXTAUTH_URL ?? "https://mit3.ru";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: node.title,
    description: node.semantic_summary,
    provider: { "@type": "Organization", name: "MIT3 Digital Agency", url: baseUrl },
    ...(node.price_from_kopecks != null
      ? {
          offers: {
            "@type": "Offer",
            price: Math.round(node.price_from_kopecks / 100),
            priceCurrency: "RUB",
            availability: "https://schema.org",
            url: `${baseUrl}/solutions/${node.slug}`,
          },
        }
      : {}),
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Breadcrumbs
        items={[{ label: "Решения", href: "/solutions" }, { label: node.title }]}
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">
                Код: {node.uid} · {node.tree_path}
              </span>
              {node.node_type === "bundle" && (
                <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                  Комплексный пакет
                </span>
              )}
              {node.lifecycle_stage === "beta" && (
                <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
                  AI / Новое направление
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {node.title}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              {node.semantic_summary}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 rounded-2xl border bg-card p-5">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Измеримый результат (Артефакт)
              </div>
              <div className="text-sm font-semibold text-foreground">
                {node.artifact ?? "По индивидуальному ТЗ"}
              </div>
            </div>
            <div className="space-y-1.5 rounded-2xl border bg-card p-5">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Ключевая метрика (KPI)
              </div>
              <div className="text-sm font-semibold text-foreground">
                {node.kpi ?? "Рост целевых показателей воронки"}
              </div>
            </div>
          </div>

          {bundleIncludes.length > 0 && (
            <div className="space-y-3 rounded-2xl border border-primary/30 bg-primary/[0.02] p-6">
              <h2 className="text-lg font-bold">
                Что входит в комплексный пакет ({bundleIncludes.length})
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {bundleIncludes.map((inc) => (
                  <Link
                    key={inc.uid}
                    href={`/solutions/${inc.slug}`}
                    className="rounded-xl border bg-background p-3.5 transition hover:border-primary"
                  >
                    <div className="text-sm font-semibold text-foreground">
                      {inc.title}
                    </div>
                    {inc.artifact && (
                      <div className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                        {inc.artifact}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-5 rounded-2xl border bg-card p-6 shadow-xs">
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">Стоимость запуска</div>
              <div className="text-2xl font-bold text-foreground">
                {formatRubFromKopecks(node.price_from_kopecks)}
              </div>
            </div>
            <dl className="space-y-2.5 border-y py-4 text-xs">
              {node.pricing_model && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Модель оплаты</dt>
                  <dd className="font-medium capitalize text-foreground">
                    {node.pricing_model}
                  </dd>
                </div>
              )}
              {node.tier && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Масштаб (Tier)</dt>
                  <dd className="font-medium text-foreground">{node.tier}</dd>
                </div>
              )}
              {node.duration_days && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Ориентир по срокам</dt>
                  <dd className="font-medium text-foreground">
                    от {node.duration_days} дней
                  </dd>
                </div>
              )}
            </dl>
            <Link
              href={`/contacts?service=${encodeURIComponent(node.slug)}`}
              className="block w-full rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Обсудить задачу и получить расчёт
            </Link>
          </div>
        </div>
      </div>

      {(prerequisites.length > 0 || upsells.length > 0) && (
        <div className="grid grid-cols-1 gap-6 border-t pt-8 md:grid-cols-2">
          {prerequisites.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-base font-bold">Рекомендуется выполнить до запуска</h2>
              <div className="space-y-2.5">
                {prerequisites.map((pre) => (
                  <Link
                    key={pre.uid}
                    href={`/solutions/${pre.slug}`}
                    className="block rounded-xl border bg-card p-4 transition hover:border-primary"
                  >
                    <div className="text-sm font-semibold">{pre.title}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {pre.semantic_summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {upsells.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-base font-bold">Логичный следующий шаг</h2>
              <div className="space-y-2.5">
                {upsells.map((up) => (
                  <Link
                    key={up.uid}
                    href={`/solutions/${up.slug}`}
                    className="block rounded-xl border bg-card p-4 transition hover:border-primary"
                  >
                    <div className="text-sm font-semibold">{up.title}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {up.semantic_summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
