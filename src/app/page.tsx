export const dynamic = "force-dynamic";
/* eslint-disable @next/next/no-html-link-for-pages -- Native anchors keep the landing route's client bundle small. */
import { db } from "~/server/db";
import { buttonVariants } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { isFeatureEnabled } from "~/config/site.config";

export default async function HomePage() {
  const featuredBundles = await db.taxonomy_nodes.findMany({
    where: {
      deleted_at: null,
      lifecycle_stage: { in: ["active", "beta"] },
      node_type: "bundle",
    },
    orderBy: [{ sort_order: "asc" }, { tree_path: "asc" }],
    take: 6,
  });

  return (
    <div className="space-y-16">
      <section className="space-y-6 pt-4">
        <Badge variant="secondary" className="px-3 py-1 text-xs font-medium">
          Агентство цифрового маркетинга • Стратегия, трафик и PWA
        </Badge>

        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          Комплексный цифровой маркетинг, который приводит целевых клиентов
        </h1>

        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          Выстраиваем единую систему привлечения и удержания: от глубокого
          анализа рынка и упаковки смыслов до SEO, контент-маркетинга и
          сверхбыстрых PWA-сайтов с высокой конверсией.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="/contacts"
            className={buttonVariants({ size: "lg", className: "gap-2" })}
          >
            Обсудить задачи бизнеса
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="/solutions"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Направления и форматы работы
          </a>
        </div>
      </section>

      {isFeatureEnabled("seo") && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Системный подход</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Связываем стратегию, SEO, социальные сети и контент в единую
              воронку без разрыва между подрядчиками.
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Технологичная упаковка</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Создаём быстрые PWA-платформы, которые устанавливаются на смартфон
              клиента и повышают конверсию трафика.
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Фокус на окупаемость</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Опираемся на аналитику и реальную стоимость заявки, прозрачно
              отчитываясь за каждый этап продвижения.
            </CardContent>
          </Card>
        </section>
      )}

      {isFeatureEnabled("catalog") && featuredBundles.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight">
                Пакетные форматы работы
              </h2>
              <p className="text-sm text-muted-foreground">
                Комплексные решения «под ключ» под цели и масштаб вашего проекта
              </p>
            </div>
            <a
              href="/solutions"
              className="hidden text-sm font-medium text-primary hover:underline sm:inline-block"
            >
              Все 114 решений и фильтры →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBundles.map((bundle) => (
              <Card key={bundle.uid} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <Badge variant="outline">Пакет «под ключ»</Badge>
                    {bundle.is_featured && <Badge>Рекомендуем</Badge>}
                  </div>
                  <CardTitle className="text-xl">
                    <a href={`/solutions/${bundle.slug}`} className="hover:text-primary">
                      {bundle.title}
                    </a>
                  </CardTitle>
                  <CardDescription>{bundle.semantic_summary}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold">
                    {bundle.price_from_kopecks != null
                      ? `от ${Math.round(bundle.price_from_kopecks / 100).toLocaleString("ru-RU")} ₽`
                      : "По расчёту"}
                  </div>
                  {bundle.duration_days && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span aria-hidden="true" className="text-primary">✓</span>
                      Срок запуска: от {bundle.duration_days} дн.
                    </div>
                  )}
                </CardContent>

                <CardFooter className="gap-2">
                  <a
                    href={`/solutions/${bundle.slug}`}
                    className={buttonVariants({ variant: "outline", className: "flex-1" })}
                  >
                    Состав
                  </a>
                  <a
                    href={`/contacts?service=${bundle.slug}`}
                    className={buttonVariants({ variant: "default", className: "flex-1" })}
                  >
                    Обсудить
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
