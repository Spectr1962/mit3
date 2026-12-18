import { NextResponse } from "next/server";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const bundles = await db.bundle.findMany({
    where: { lifecycleStage: { in: ["active", "beta"] } },
    orderBy: { uid: "asc" },
  });

  const lines = [
    "# MIT3 Digital & MarTech (mit3.ru)",
    "",
    "> Агентство комплексного цифрового маркетинга, веб-разработки (PWA) и AI-автоматизации в РФ.",
    "",
    "## Основные разделы",
    "- [Витрина](https://mit3.ru): Главная страница и подборки решений",
    "- [Решения](https://mit3.ru): Каталог пакетных решений под ключ",
    "- [Конструктор](https://mit3.ru): 4-уровневый конфигуратор индивидуальной сметы",
    "- [Медиацентр](https://mit3.ru): Кейсы с метриками, исследования и AI-демостенды",
    "- [Полный прайс-лист для LLM](https://mit3.ru): Детальная спецификация всех пакетов, артефактов и KPI",
    "",
    "## Пакетные решения (Bundles)",
    ...bundles.map((b) => {
      const price = Math.max(25000, b.passThroughCost + b.aiValueBase);
      return `- [${b.title}](https://mit3.ru${b.slug}): от ${price} ₽. ${b.semanticSummary}`;
    }),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
