import fs from "node:fs";
import path from "node:path";
import {
  PrismaClient,
  DripRolloutStatus,
  LegalDocType,
  TaxRegimeMode,
} from "@prisma/client";
import { z } from "zod";
import { ACTIVE_LEGAL_DOCUMENTS } from "../src/lib/legal-documents";

const prisma = new PrismaClient();
const forcePrices = process.argv.includes("--force-prices");

const SectorSchema = z.object({
  uid: z.string(),
  name: z.string(),
  sortOrder: z.number(),
});
const IndustrySchema = z.object({
  uid: z.string(),
  slug: z.string(),
  macroSectorUid: z.string(),
  name: z.string(),
  avgCheckLabel: z.string().optional(),
  aiHookTitle: z.string().optional(),
});
const ServiceSchema = z.object({
  uid: z.string(),
  slug: z.string(),
  level: z.number().int().min(1).max(4),
  parentUid: z.string().nullable(),
  title: z.string(),
  shortSummary: z.string(),
  basePriceRub: z.number().int().positive(),
  slaDays: z.number().int().positive(),
  deliverableText: z.string(),
});
const BundleSchema = z.object({
  uid: z.string(),
  slug: z.string(),
  tierBadge: z.string(),
  title: z.string(),
  subtitle: z.string(),
  basePriceRub: z.number().int().positive(),
  slaDays: z.number().int().positive(),
  isOneTimeAudit: z.boolean(),
  retainerUpsellUid: z.string().nullable(),
  serviceUids: z.array(z.string()).min(1),
});
const PlaybookSchema = z.object({
  bundleUid: z.string(),
  version: z.number().int(),
  milestonesTemplate: z.array(z.any()),
  metricKeysTemplate: z.array(z.string()),
  welcomeMessageMd: z.string(),
});
const SystemInitSchema = z.object({
  settings: z.array(
    z.object({ key: z.string(), valueJson: z.any(), description: z.string() }),
  ),
  prompts: z.array(
    z.object({
      promptKey: z.string(),
      version: z.number(),
      systemPrompt: z.string(),
      stopWordsArray: z.array(z.string()),
    }),
  ),
});

function readJson<T>(fileName: string, schema: z.ZodType<T>): T {
  const fullPath = path.join(
    decodeURIComponent(new URL(".", import.meta.url).pathname),
    "seed-data",
    fileName,
  );
  const raw = JSON.parse(fs.readFileSync(fullPath, "utf-8"));
  return schema.parse(raw);
}

async function main() {
  const sectors = readJson("01-sectors.json", z.array(SectorSchema));
  const industries = readJson("02-industries.json", z.array(IndustrySchema));
  const services = readJson("03-services.json", z.array(ServiceSchema)).sort(
    (a, b) => a.level - b.level,
  );
  const bundles = readJson("04-bundles.json", z.array(BundleSchema));
  const playbooks = readJson("05-playbooks.json", z.array(PlaybookSchema));
  const sysInit = readJson("06-system-init.json", SystemInitSchema);
  const legalDocs = ACTIVE_LEGAL_DOCUMENTS.map((doc) => ({
    ...doc,
    docType: LegalDocType[doc.docType],
  }));

  await prisma.$transaction(async (tx) => {
    const sectorMap = new Map<string, string>();
    for (const s of sectors) {
      const rec = await tx.macroSector.upsert({
        where: { uid: s.uid },
        update: { name: s.name, sortOrder: s.sortOrder },
        create: s,
      });
      sectorMap.set(s.uid, rec.id);
    }

    const industryRecords = [];
    for (const ind of industries) {
      const macroSectorId = sectorMap.get(ind.macroSectorUid);
      if (!macroSectorId)
        throw new Error(`Unknown macroSectorUid: ${ind.macroSectorUid}`);
      const rec = await tx.industryNode.upsert({
        where: { uid: ind.uid },
        update: {
          name: ind.name,
          slug: ind.slug,
          avgCheckLabel: ind.avgCheckLabel,
          aiHookTitle: ind.aiHookTitle,
        },
        create: {
          uid: ind.uid,
          slug: ind.slug,
          macroSectorId,
          name: ind.name,
          avgCheckLabel: ind.avgCheckLabel,
          aiHookTitle: ind.aiHookTitle,
        },
      });
      industryRecords.push({ ...rec, macroSectorUid: ind.macroSectorUid });
    }

    const serviceMap = new Map<string, string>();
    for (const srv of services) {
      const rec = await tx.serviceItem.upsert({
        where: { uid: srv.uid },
        update: {
          slug: srv.slug,
          level: srv.level,
          parentUid: srv.parentUid,
          title: srv.title,
          shortSummary: srv.shortSummary,
          slaDays: srv.slaDays,
          deliverableText: srv.deliverableText,
          ...(forcePrices ? { basePriceRub: srv.basePriceRub } : {}),
        },
        create: srv,
      });
      serviceMap.set(srv.uid, rec.id);
    }

    const bundleMap = new Map<string, string>();
    const bundleRecords = [];
    for (const bnd of bundles) {
      const rec = await tx.serviceBundle.upsert({
        where: { uid: bnd.uid },
        update: {
          slug: bnd.slug,
          tierBadge: bnd.tierBadge,
          title: bnd.title,
          subtitle: bnd.subtitle,
          slaDays: bnd.slaDays,
          isOneTimeAudit: bnd.isOneTimeAudit,
          retainerUpsellUid: bnd.retainerUpsellUid,
          ...(forcePrices ? { basePriceRub: bnd.basePriceRub } : {}),
        },
        create: {
          uid: bnd.uid,
          slug: bnd.slug,
          tierBadge: bnd.tierBadge,
          title: bnd.title,
          subtitle: bnd.subtitle,
          basePriceRub: bnd.basePriceRub,
          slaDays: bnd.slaDays,
          isOneTimeAudit: bnd.isOneTimeAudit,
          retainerUpsellUid: bnd.retainerUpsellUid,
        },
      });
      bundleMap.set(bnd.uid, rec.id);
      bundleRecords.push(rec);

      await tx.bundleServiceItem.deleteMany({ where: { bundleId: rec.id } });
      await tx.bundleServiceItem.createMany({
        data: bnd.serviceUids.map((sUid, idx) => {
          const serviceId = serviceMap.get(sUid);
          if (!serviceId) throw new Error(`Unknown serviceUid: ${sUid}`);
          return { bundleId: rec.id, serviceId, sortOrder: idx + 1 };
        }),
      });
    }

    for (const pb of playbooks) {
      const bundleId = bundleMap.get(pb.bundleUid);
      if (!bundleId) continue;
      await tx.provisioningPlaybook.upsert({
        where: { bundleId },
        update: {
          version: pb.version,
          milestonesTemplate: pb.milestonesTemplate,
          metricKeysTemplate: pb.metricKeysTemplate,
          welcomeMessageMd: pb.welcomeMessageMd,
        },
        create: {
          bundleId,
          version: pb.version,
          milestonesTemplate: pb.milestonesTemplate,
          metricKeysTemplate: pb.metricKeysTemplate,
          welcomeMessageMd: pb.welcomeMessageMd,
        },
      });
    }

    let pairIndex = 0;
    for (const ind of industryRecords) {
      for (const bnd of bundleRecords) {
        const fullSlug = `${ind.slug}/${bnd.slug}`;
        const isSensitive =
          ind.macroSectorUid === "sec_med" ||
          ind.macroSectorUid === "sec_legal";
        const rolloutBatch = Math.floor(pairIndex / 15) + 1;
        pairIndex++;

        await tx.nicheSolutionPage.upsert({
          where: {
            industryId_bundleId: { industryId: ind.id, bundleId: bnd.id },
          },
          update: { h1Title: `${bnd.title} для ниши «${ind.name}»` },
          create: {
            industryId: ind.id,
            bundleId: bnd.id,
            fullSlug,
            h1Title: `${bnd.title} для ниши «${ind.name}»`,
            directAnswerBox: `${bnd.title} под ключ для сферы «${ind.name}»: срок ${bnd.slaDays} рабочих дней, стоимость от ${bnd.basePriceRub.toLocaleString("ru-RU")} ₽. Пакет включает планирование, запуск и передачу понятных отчётов по заявкам и маркетинговым результатам.`,
            faqJson: [
              {
                q: `Сколько стоит внедрение для ниши ${ind.name}?`,
                a: `Базовая стоимость пакета от ${bnd.basePriceRub.toLocaleString("ru-RU")} ₽.`,
              },
              {
                q: `За какой срок запускается решение?`,
                a: `Стартовый срок запуска составляет ${bnd.slaDays} рабочих дней с учётом согласованных исходных данных.`,
              },
              {
                q: `Что включено в передачу проекта?`,
                a: `Передаются настройки, инструкции и план дальнейшего развития: контент, лидогенерация, аналитика и интеграции из состава пакета.`,
              },
            ],
            rolloutBatch,
            dripStatus: isSensitive
              ? DripRolloutStatus.GUARDRAIL_HOLD
              : DripRolloutStatus.QUEUED,
            guardrailReason: isSensitive ? "SENSITIVE_SECTOR_REVIEW" : null,
          },
        });
      }
    }

    for (const st of sysInit.settings) {
      await tx.systemSetting.upsert({
        where: { key: st.key },
        update: {},
        create: {
          key: st.key,
          valueJson: st.valueJson,
          description: st.description,
        },
      });
    }

    for (const pr of sysInit.prompts) {
      await tx.promptVersion.upsert({
        where: {
          promptKey_version: { promptKey: pr.promptKey, version: pr.version },
        },
        update: {},
        create: {
          promptKey: pr.promptKey,
          version: pr.version,
          systemPrompt: pr.systemPrompt,
          stopWordsArray: pr.stopWordsArray,
          isActive: true,
        },
      });
    }

    for (const doc of legalDocs) {
      await tx.legalDocVersion.updateMany({
        where: {
          docType: doc.docType,
          isActive: true,
          versionCode: { not: doc.versionCode },
        },
        data: { isActive: false },
      });

      await tx.legalDocVersion.upsert({
        where: {
          docType_versionCode: {
            docType: doc.docType,
            versionCode: doc.versionCode,
          },
        },
        update: { contentMd: doc.contentMd, isActive: true },
        create: {
          docType: doc.docType,
          versionCode: doc.versionCode,
          contentMd: doc.contentMd,
          isActive: true,
        },
      });
    }

    for (const year of [2026, 2027]) {
      await tx.taxPeriodLedger.upsert({
        where: { year_taxRegime: { year, taxRegime: TaxRegimeMode.NPD } },
        update: {},
        create: {
          year,
          taxRegime: TaxRegimeMode.NPD,
          totalIncomeRub: 0,
          limitAlertSent: false,
        },
      });
    }
  });

  console.log("Seed completed successfully");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
