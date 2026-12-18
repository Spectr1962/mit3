import { type PrismaClient } from "../generated/prisma";

export async function seedNicheSolutionBridges(prisma: PrismaClient) {
  const [industries, bundles] = await Promise.all([
    prisma.industryNode.findMany({ where: { level: 1 }, orderBy: { uid: "asc" } }),
    prisma.bundle.findMany({ orderBy: { uid: "asc" } }),
  ]);

  const bundleMap = new Map(bundles.map((b) => [b.uid, b]));
  let createdCount = 0;

  for (let i = 0; i < industries.length; i++) {
    const ind = industries[i]!;
    for (let j = 0; j < ind.entryBundles.length; j++) {
      const bUid = ind.entryBundles[j]!;
      const bundle = bundleMap.get(bUid);
      if (!bundle) continue;

      const isFirstBatch = j === 0;
      const basePrice = Math.max(25000, bundle.passThroughCost + bundle.aiValueBase);
      const nichePrice =
        Math.round((basePrice * ind.complexityMultiplier) / 1000) * 1000;

      const staticH1 = `${bundle.title.split(":")[0]} для направления «${ind.title}»`;
      const directAnswerBlock = `Внедрение решения «${bundle.title}» адаптировано под специфику ниши «${ind.title}» (средний чек ${ind.checkRange ?? "от 100 тыс. ₽"}). ${bundle.semanticSummary} Итоговый результат: ${bundle.artifact}. Стартовая стоимость внедрения — от ${nichePrice.toLocaleString("ru-RU")} ₽.`;

      const faqJson = [
        {
          q: `Сколько стоит внедрение для направления «${ind.title}»?`,
          a: `Базовая стоимость пакета с учётом отраслевого коэффициента сложности (${ind.complexityMultiplier}x) начинается от ${nichePrice.toLocaleString("ru-RU")} ₽. Точная смета зависит от масштаба команды и наличия CRM.`,
        },
        {
          q: `Какие требования законодательства РФ учитываются при запуске?`,
          a: `Мы строго соблюдаем отраслевые нормы: ${ind.complianceRules}.`,
        },
        {
          q: `Какой измеримый результат мы получим по итогам работ?`,
          a: `Вы получаете готовый артефакт (${bundle.artifact}) с фиксацией ключевого показателя эффективности: ${bundle.kpi}.`,
        },
      ];

      await prisma.nicheSolutionBridge.upsert({
        where: {
          industryUid_bundleUid: {
            industryUid: ind.uid,
            bundleUid: bundle.uid,
          },
        },
        update: {
          staticH1,
          directAnswerBlock,
          faqJson,
          complianceChecked: true,
        },
        create: {
          industryUid: ind.uid,
          bundleUid: bundle.uid,
          staticH1,
          directAnswerBlock,
          faqJson,
          complianceChecked: true,
          indexStatus: isFirstBatch ? "INDEX" : "NOINDEX",
          rolloutBatch: j + 1,
          publishedAt: isFirstBatch ? new Date() : null,
        },
      });

      createdCount++;
    }
  }

  console.log(`Seeded ${createdCount} Niche x Solution bridges (batch 1 indexed, batches 2-3 queued for Drip-Feed).`);
}
