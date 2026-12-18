import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  SlidersHorizontal,
  Sparkles,
  Search,
  Bot,
  CheckCircle2,
} from "lucide-react";
import { api } from "~/trpc/server";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [bundles, industries, catalog] = await Promise.all([
    api.bundles.getAll(),
    api.industries.getAll(),
    api.taxonomy.getBuilderCatalog(),
  ]);

  const popularServices = catalog.options
    .filter((o) => o.uid.startsWith("itm_"))
    .slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-4 pt-[calc(16px+env(safe-area-inset-top))] pb-12 md:px-8 md:pt-8">
      {/* Заголовок и быстрые действия */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[2.125rem] leading-[2.5625rem] font-bold tracking-[-0.022em]">
            Витрина
          </h1>
          <p className="mt-1 text-[15px] text-muted-foreground">
            Готовые пакетные решения, отраслевые треки и конструктор смет MIT3.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-secondary px-3.5 text-[14px] font-semibold text-foreground transition-transform active:scale-95"
          >
            <Search className="h-4 w-4 text-primary" />
            <span>Поиск услуг</span>
          </Link>
          <Link
            href="/builder"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-4 text-[14px] font-semibold text-primary-foreground shadow-xs transition-transform active:scale-95"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Конструктор</span>
          </Link>
        </div>
      </div>

      {/* 1. Hero Snap Carousel: Флагманские пакетные решения */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[20px] font-bold tracking-[-0.017em]">
            Флагманские пакеты под ключ
          </h2>
          <Link href="/solutions" className="text-[14px] font-semibold text-primary">
            Все {bundles.length} пакетов
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {bundles.slice(0, 3).map((bundle) => (
            <Link
              key={bundle.uid}
              href={`/solutions/${bundle.slug}`}
              className="flex w-[84vw] shrink-0 snap-center flex-col justify-between rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-transform active:scale-[0.98] md:w-auto dark:border dark:border-white/[0.08] dark:shadow-none"
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                  <Sparkles className="h-3 w-3" />
                  Решение · Tier {bundle.tier}
                </span>
                <h3 className="mt-3 text-[18px] leading-snug font-bold tracking-tight">
                  {bundle.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[14px] text-muted-foreground">
                  {bundle.semanticSummary}
                </p>
                <div className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="line-clamp-1">{bundle.artifact}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3.5">
                <span className="text-[17px] font-bold">
                  от {bundle.startPriceRub.toLocaleString("ru-RU")} ₽
                </span>
                <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-primary">
                  Открыть <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Отраслевые направления (iOS Inset Grouped List) */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[20px] font-bold tracking-[-0.017em]">
            Решения по отраслям
          </h2>
          <Link href="/media" className="inline-flex items-center gap-1 text-[14px] font-semibold text-primary">
            <Bot className="h-4 w-4" />
            <span>Тест AI в нише</span>
          </Link>
        </div>

        <div className="divide-y divide-border/50 overflow-hidden rounded-2xl bg-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          {industries.map((ind) => {
            const firstBridge = ind.bridges[0]?.bundle;
            const href = firstBridge
              ? `/industries/${ind.slug}/${firstBridge.slug}`
              : "/solutions";
            return (
              <Link
                key={ind.uid}
                href={href}
                className="flex min-h-[64px] items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-secondary/50 active:bg-secondary"
              >
                <div>
                  <p className="text-[16px] font-semibold text-foreground">{ind.title}</p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    Чек ниши: {ind.checkRange ?? "по запросу"} · {ind.aiHookTitle?.split(":")[0]}
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground/70" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Популярные модули для быстрого старта */}
      {popularServices.length > 0 && (
        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[20px] font-bold tracking-[-0.017em]">
              Популярные модули в Конструкторе
            </h2>
            <Link href="/services" className="text-[14px] font-semibold text-primary">
              Все {catalog.options.length} модулей
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {popularServices.map((srv) => (
              <Link
                key={srv.uid}
                href="/builder"
                className="flex items-center justify-between gap-3 rounded-2xl bg-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-transform active:scale-[0.99] dark:border dark:border-white/[0.08] dark:shadow-none"
              >
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold">{srv.title}</p>
                  <p className="mt-0.5 text-xs font-bold text-primary">
                    от {srv.startPriceRub.toLocaleString("ru-RU")} ₽
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground/70" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
