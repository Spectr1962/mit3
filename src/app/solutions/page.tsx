import { api } from "~/trpc/server";
import { SolutionsCatalog } from "~/components/solutions/SolutionsCatalog";

export const dynamic = "force-dynamic";

export default async function SolutionsPage() {
  const [bundles, industries] = await Promise.all([
    api.bundles.getAll(),
    api.industries.getAll(),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 pt-[calc(16px+env(safe-area-inset-top))] md:px-8 md:pt-8">
      <div className="mb-6">
        <h1 className="text-[2.125rem] leading-[2.5625rem] font-bold tracking-[-0.022em]">
          Решения
        </h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground">
          Готовые пакеты под ключ с прозрачной сметой, сроками и фиксацией KPI.
        </p>
      </div>

      <SolutionsCatalog bundles={bundles} industries={industries} />
    </main>
  );
}
