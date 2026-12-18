import { NextResponse } from "next/server";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const [bundles, industries] = await Promise.all([
    db.bundle.findMany({
      where: { lifecycleStage: { in: ["active", "beta"] } },
      orderBy: { uid: "asc" },
    }),
    db.industryNode.findMany({
      where: { level: 1 },
      orderBy: { uid: "asc" },
    }),
  ]);

  const sections = [
    "# MIT3 Digital & MarTech — Полная спецификация услуг и цен (РФ, 2026)",
    "",
    "По стандарту внедрения MIT3 все пакетные решения имеют фиксированный базовый порог (Floor Price >= 25 000 ₽), измеримый итоговый Artifact и прозрачный KPI.",
    "",
    "## Пакетные решения (Bundles v4.0)",
    ...bundles.map((b) => {
      const price = Math.max(25000, b.passThroughCost + b.aiValueBase);
      return [
        `### ${b.title} (${b.uid})`,
        `- URL: https://mit3.ru${b.slug}`,
        `- Стартовая стоимость: от ${price} ₽ (модель: ${b.pricingModel})`,
        `- Описание: ${b.semanticSummary}`,
        `- Итоговый артефакт: ${b.artifact}`,
        `- Целевой KPI: ${b.kpi}`,
        `- Условие старта: ${b.clientPrecondition}`,
        b.requiredPrerequisiteUid
          ? `- Обязательный фундамент при I0_Zero: ${b.requiredPrerequisiteUid}`
          : null,
        "",
      ]
        .filter(Boolean)
        .join("\n");
    }),
    "## Профильные отрасли (Industry Taxonomy v3.0)",
    ...industries.map(
      (ind) =>
        `- **${ind.title}** (${ind.uid}): чек ниши ${ind.checkRange ?? "по запросу"}, коэф. сложности ${ind.complexityMultiplier}x. Комплаенс РФ: ${ind.complianceRules}`,
    ),
  ];

  return new NextResponse(sections.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
