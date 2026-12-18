export const dynamic = "force-dynamic";
import { type Metadata } from "next";
import Link from "next/link";
import { db } from "~/server/db";
import { Breadcrumbs } from "~/components/shared/Breadcrumbs";

export const metadata: Metadata = {
    title: "Прайс-лист и стоимость решений | MIT3",
    description:
        "Актуальная стоимость услуг и пакетных решений цифрового маркетинга, разработки PWA, SEO/GEO, рекламы, продакшна и AI-автоматизации.",
};

function formatRubFromKopecks(kopecks: number | null | undefined): string {
    if (kopecks == null) return "По расчёту";
    return `от ${Math.round(kopecks / 100).toLocaleString("ru-RU")} ₽`;
}

export default async function PricingPage() {
    const nodes = await db.taxonomy_nodes.findMany({
        where: {
            deleted_at: null,
            lifecycle_stage: { in: ["active", "beta"] },
            node_type: { in: ["domain", "bundle", "atom"] },
        },
        orderBy: [{ sort_order: "asc" }, { tree_path: "asc" }],
        select: {
            uid: true,
            tree_path: true,
            node_type: true,
            slug: true,
            title: true,
            pricing_model: true,
            tier: true,
            price_from_kopecks: true,
            duration_days: true,
        },
    });

    const domains = nodes.filter((n) => n.node_type === "domain");
    const bundles = nodes.filter((n) => n.node_type === "bundle");
    const atoms = nodes.filter((n) => n.node_type === "atom");

    return (
        <div className="space-y-10">
            <Breadcrumbs items={[{ label: "Цены" }]} />

            <div className="space-y-3">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Стоимость решений и пакетных запусков
                </h1>
                <p className="max-w-3xl text-base text-muted-foreground">
                    Прозрачная структура бюджетов по всем 7 направлениям. Итоговая смета
                    фиксируется в договоре после экспресс-аудита задачи.
                </p>
            </div>

            {bundles.length > 0 && (
                <section className="space-y-4">
                    <h2 className="text-xl font-bold">Комплексные пакеты «под ключ»</h2>
                    <div className="overflow-hidden rounded-2xl border bg-card">
                        <div className="divide-y">
                            {bundles.map((b) => (
                                <div
                                    key={b.uid}
                                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <Link
                                            href={`/solutions/${b.slug}`}
                                            className="font-semibold text-foreground hover:text-primary"
                                        >
                                            {b.title}
                                        </Link>
                                        <div className="text-xs text-muted-foreground">
                                            Формат: {b.pricing_model ?? "под ключ"}
                                            {b.duration_days ? ` · от ${b.duration_days} дн.` : ""}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-bold">
                                            {formatRubFromKopecks(b.price_from_kopecks)}
                                        </span>
                                        <Link
                                            href={`/contacts?service=${encodeURIComponent(b.slug)}`}
                                            className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
                                        >
                                            Заказать
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {domains.map((dom) => {
                const domAtoms = atoms.filter((a) =>
                    a.tree_path.startsWith(`${dom.tree_path}.`)
                );
                if (domAtoms.length === 0) return null;

                return (
                    <section key={dom.uid} className="space-y-3">
                        <h2 className="text-lg font-bold">
                            {dom.tree_path}. {dom.title}
                        </h2>
                        <div className="overflow-hidden rounded-2xl border bg-card">
                            <div className="divide-y">
                                {domAtoms.map((srv) => (
                                    <div
                                        key={srv.uid}
                                        className="flex flex-col justify-between gap-2 px-4 py-3 text-sm sm:flex-row sm:items-center"
                                    >
                                        <div className="space-y-0.5">
                                            <Link
                                                href={`/solutions/${srv.slug}`}
                                                className="font-medium text-foreground hover:text-primary"
                                            >
                                                {srv.title}
                                            </Link>
                                            <div className="text-xs text-muted-foreground">
                                                {srv.pricing_model ? `Оплата: ${srv.pricing_model}` : ""}
                                                {srv.tier ? ` · Tier ${srv.tier}` : ""}
                                                {srv.duration_days ? ` · от ${srv.duration_days} дн.` : ""}
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-3">
                                            <span className="font-semibold">
                                                {formatRubFromKopecks(srv.price_from_kopecks)}
                                            </span>
                                            <Link
                                                href={`/contacts?service=${encodeURIComponent(srv.slug)}`}
                                                className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-muted"
                                            >
                                                Расчёт
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
