import { api } from "~/trpc/server";
import { ServicesSearchClient } from "~/components/services/ServicesSearchClient";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const { domains, options } = await api.taxonomy.getBuilderCatalog();

  return (
    <main className="mx-auto max-w-4xl px-4 pt-[calc(16px+env(safe-area-inset-top))] md:px-8 md:pt-8">
      <div className="mb-5">
        <h1 className="text-[2.125rem] leading-[2.5625rem] font-bold tracking-[-0.022em]">
          Все услуги и поиск
        </h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground">
          Быстрый поиск по всем направлениям, пакетным решениям и атомарным модулям MIT3.
        </p>
      </div>
      <ServicesSearchClient domains={domains} items={options} />
    </main>
  );
}
