import { api } from "~/trpc/server";
import { BuilderConfigurator } from "~/components/builder/BuilderConfigurator";

export const dynamic = "force-dynamic";

export default async function BuilderPage() {
  const { domains, categories, options } = await api.taxonomy.getBuilderCatalog();

  return (
    <main className="mx-auto max-w-4xl px-4 pt-[calc(16px+env(safe-area-inset-top))] md:px-8 md:pt-8">
      <div className="mb-6">
        <h1 className="text-[2.125rem] leading-[2.5625rem] font-bold tracking-[-0.022em]">
          Конструктор
        </h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground">
          {options.length} готовых пакетов и атомарных услуг по 7 направлениям и {categories.length} категориям.
        </p>
      </div>
      <BuilderConfigurator domains={domains} categories={categories} options={options} />
    </main>
  );
}
