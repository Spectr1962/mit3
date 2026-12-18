import { NextResponse } from "next/server";
import { db } from "~/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
    const baseUrl = process.env.NEXTAUTH_URL ?? "https://mit3.ru";
    const nodes = await db.taxonomy_nodes.findMany({
        where: {
            deleted_at: null,
            no_index: false,
            lifecycle_stage: "active",
            node_type: { in: ["domain", "category", "atom", "bundle"] },
        },
        orderBy: [{ tree_path: "asc" }],
        select: {
            tree_path: true,
            node_type: true,
            slug: true,
            title: true,
            semantic_summary: true,
            artifact: true,
            price_from_kopecks: true,
        },
    });

    const lines: string[] = [
        "# MIT3 Digital Agency — Каталог решений и услуг",
        "",
        "> Комплексный цифровой маркетинг, разработка веб-платформ и PWA, SEO/GEO-продвижение, перформанс-трафик, контент-продакшн, CRM-маркетинг и AI-автоматизация.",
        "",
        "## Структура решений",
        "",
    ];

    for (const n of nodes) {
        if (n.node_type === "domain") {
            lines.push(`### ${n.tree_path}. ${n.title}`);
            lines.push(`${n.semantic_summary}`);
            lines.push("");
        } else if (n.node_type === "category") {
            lines.push(`#### ${n.tree_path} ${n.title}`);
        } else {
            const priceStr =
                n.price_from_kopecks != null
                    ? ` (от ${Math.round(n.price_from_kopecks / 100)} RUB)`
                    : "";
            const artifactStr = n.artifact ? ` — Результат: ${n.artifact}` : "";
            lines.push(
                `- [${n.title}](${baseUrl}/solutions/${n.slug})${priceStr}: ${n.semantic_summary}${artifactStr}`
            );
        }
    }

    return new NextResponse(lines.join("\n"), {
        status: 200,
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
