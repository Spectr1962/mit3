export const dynamic = "force-dynamic";
import { type Metadata } from "next";
import { api } from "~/trpc/server";
import { Breadcrumbs } from "~/components/shared/Breadcrumbs";
import { SolutionsExplorer } from "~/components/solutions/SolutionsExplorer";

export const metadata: Metadata = {
  title: "Решения и каталог услуг цифрового маркетинга | MIT3",
  description:
    "Системный каталог решений по росту бизнеса: от стратегии, разработки PWA и CRM до SEO, GEO/AI-оптимизации, перформанс-трафика и сквозной аналитики.",
};

export default async function SolutionsPage() {
  const [domains, facets, firstBatch, secondBatch, thirdBatch] = await Promise.all([
    api.taxonomy.getNavigationTree(),
    api.taxonomy.getFacets(),
    api.taxonomy.listSolutions({ limit: 50, offset: 0 }),
    api.taxonomy.listSolutions({ limit: 50, offset: 50 }),
    api.taxonomy.listSolutions({ limit: 50, offset: 100 }),
  ]);

  const allItems = [
    ...firstBatch.items,
    ...secondBatch.items,
    ...thirdBatch.items,
  ];

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Решения" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Каталог решений для роста бизнеса
        </h1>
        <p className="max-w-3xl text-base text-muted-foreground">
          Выберите готовый пакет «под ключ» или соберите индивидуальную связку
          инструментов по этапу развития, отрасли и бизнес-задаче.
        </p>
      </div>

      <SolutionsExplorer domains={domains} facets={facets} initialItems={allItems} />
    </div>
  );
}
