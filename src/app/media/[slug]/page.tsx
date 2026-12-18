import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Clock, TrendingUp, CheckCircle2, ArrowUpRight, Sparkles } from "lucide-react";
import { MEDIA_ARTICLES } from "~/data/media-articles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = MEDIA_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Материал не найден" };

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `https://mit3.ru{article.slug}` },
  };
}

export default async function MediaArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = MEDIA_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: "MIT3 Digital & MarTech", url: "https://mit3.ru" },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#article-summary", "h1"],
    },
  };

  return (
    <article className="mx-auto max-w-3xl px-4 pt-[calc(12px+env(safe-area-inset-top))] pb-16 md:px-8 md:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="mb-5">
        <Link
          href="/media"
          className="inline-flex min-h-[44px] items-center gap-1 text-[16px] font-medium text-primary"
        >
          <ChevronLeft className="h-5 w-5" />
          <span>Медиацентр</span>
        </Link>
      </div>

      <div className="rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:p-7 dark:border dark:border-white/[0.08] dark:shadow-none">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary">
            {article.tag}
          </span>
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime} · {article.publishedAt}
          </span>
        </div>

        <h1 className="mt-3 text-[1.625rem] leading-[2rem] font-bold tracking-[-0.02em] md:text-[2rem] md:leading-[2.4rem]">
          {article.title}
        </h1>

        <p
          id="article-summary"
          className="mt-4 rounded-xl bg-secondary/70 p-4 text-[15px] leading-relaxed font-medium text-foreground"
        >
          {article.summary}
        </p>

        {/* Измеримые результаты (KPI Grid) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {article.results.map((res) => (
            <div key={res.label} className="rounded-xl bg-secondary/50 p-3.5">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                {res.label}
              </span>
              <p className="mt-1 text-[16px] font-bold text-foreground">{res.value}</p>
            </div>
          ))}
        </div>

        {/* Исходная задача */}
        <section className="mt-7">
          <h2 className="text-[18px] font-bold">Исходная ситуация и проблема</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            {article.challenge}
          </p>
        </section>

        {/* Этапы внедрения */}
        <section className="mt-6">
          <h2 className="text-[18px] font-bold">Как мы решили задачу по стандарту MIT3</h2>
          <ol className="mt-3 space-y-3">
            {article.solutionSteps.map((step, idx) => (
              <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                  {idx + 1}
                </span>
                <span className="text-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Переход к решению */}
        <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Готовый пакет из этого кейса</span>
          </div>
          <p className="mt-1.5 text-[16px] font-bold">{article.targetBundleTitle}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/solutions/${article.targetBundleSlug}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-transform active:scale-95"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Применить в своём проекте</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/builder"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-secondary px-4 text-[14px] font-semibold text-foreground"
            >
              Собрать в Конструкторе
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
