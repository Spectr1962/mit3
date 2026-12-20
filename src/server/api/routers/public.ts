import { createHash, randomBytes } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";
import {
  CalculateEstimateInputSchema,
  CaptureLeadInputSchema,
  RunGeoRadarInputSchema,
} from "../schemas";
import {
  calculateEstimate,
  DEFAULT_PRICING_MULTIPLIERS,
  type PricingMultipliers,
} from "../../domain/pricing";
import {
  consumeGeoRadarQuota,
  DEFAULT_DAILY_LLM_BUDGET_RUB,
  evaluateBudgetGuardrail,
  getMoscowDayWindow,
} from "../../domain/finops";
import { sanitizePublicReportPayload } from "../../domain/security";
import { sendFounderTelegramAlert } from "../../services/geo-radar/telegram";

function normalizeDomain(rawUrl: string): string {
  const cleaned = rawUrl
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "");
  return cleaned.split("/")[0]?.split("?")[0] ?? cleaned;
}

export const publicRouter = createTRPCRouter({
  getCatalog: publicProcedure.query(async ({ ctx }) => {
    const [sectors, industries, services, bundles, multipliersSetting] =
      await Promise.all([
        ctx.db.macroSector.findMany({ orderBy: { sortOrder: "asc" } }),
        ctx.db.industryNode.findMany({
          where: { status: "ACTIVE" },
          orderBy: { name: "asc" },
        }),
        ctx.db.serviceItem.findMany({
          where: { status: "ACTIVE" },
          orderBy: [{ level: "asc" }, { uid: "asc" }],
        }),
        ctx.db.serviceBundle.findMany({
          where: { status: "ACTIVE" },
          include: {
            items: {
              include: { service: { select: { uid: true } } },
              orderBy: { sortOrder: "asc" },
            },
          },
          orderBy: { uid: "asc" },
        }),
        ctx.db.systemSetting.findUnique({
          where: { key: "pricing_multipliers" },
        }),
      ]);

    const multipliers =
      (multipliersSetting?.valueJson as PricingMultipliers | undefined) ??
      DEFAULT_PRICING_MULTIPLIERS;

    return {
      sectors,
      industries,
      services,
      bundles: bundles.map((b) => ({
        ...b,
        serviceUids: b.items.map((i) => i.service.uid),
      })),
      multipliers,
    };
  }),

  calculateEstimate: publicProcedure
    .input(CalculateEstimateInputSchema)
    .query(async ({ ctx, input }) => {
      const [services, bundles, multipliersSetting] = await Promise.all([
        ctx.db.serviceItem.findMany({ where: { status: "ACTIVE" } }),
        ctx.db.serviceBundle.findMany({
          where: { status: "ACTIVE" },
          include: {
            items: { include: { service: { select: { uid: true } } } },
          },
        }),
        ctx.db.systemSetting.findUnique({
          where: { key: "pricing_multipliers" },
        }),
      ]);

      const multipliers =
        (multipliersSetting?.valueJson as PricingMultipliers | undefined) ??
        DEFAULT_PRICING_MULTIPLIERS;

      return calculateEstimate({
        selectedBundleUid: input.selectedBundleUid,
        selectedServiceUids: input.selectedServiceUids,
        scaleTier: input.scaleTier,
        infraTier: input.infraTier,
        catalog: {
          services: services.map((s) => ({
            uid: s.uid,
            title: s.title,
            basePriceRub: s.basePriceRub,
            slaDays: s.slaDays,
            isActive: s.status === "ACTIVE",
          })),
          bundles: bundles.map((b) => ({
            uid: b.uid,
            title: b.title,
            basePriceRub: b.basePriceRub,
            slaDays: b.slaDays,
            isOneTimeAudit: b.isOneTimeAudit,
            isActive: b.status === "ACTIVE",
            serviceUids: b.items.map((i) => i.service.uid),
          })),
          multipliers,
        },
      });
    }),

  runGeoRadar: publicProcedure
    .input(RunGeoRadarInputSchema)
    .mutation(async ({ ctx, input }) => {
      const domain = normalizeDomain(input.domainUrl);
      if (!domain || !domain.includes(".")) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Укажите корректный домен сайта",
        });
      }

      const now = new Date();
      const rawIp =
        ctx.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        ctx.headers.get("cf-connecting-ip")?.trim() ??
        ctx.headers.get("x-real-ip")?.trim();
      if (!ctx.user && !rawIp) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Не удалось определить IP-адрес для бесплатной проверки",
        });
      }
      const quota = await consumeGeoRadarQuota(ctx.db, {
        userId: ctx.user?.id ?? null,
        rawIp,
        now,
      });
      if (!quota.allowed) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: "Бесплатная проверка уже использована. Попробуйте завтра.",
        });
      }

      const cached = await ctx.db.geoRadarDomainCache.findUnique({
        where: { domainNormalized: domain },
      });

      let reportData: Record<string, unknown>;
      if (cached && cached.expiresAt > now) {
        reportData = cached.cachedResultJson as Record<string, unknown>;
      } else {
        const killSwitch = await ctx.db.systemSetting.findUnique({
          where: { key: "enable_public_geo_radar" },
        });
        const switchVal = killSwitch?.valueJson as
          { enabled?: boolean; dailyBudgetRub?: number } | undefined;
        const { windowStart, windowReset } = getMoscowDayWindow(now);
        const usage = await ctx.db.aiUsageLog.aggregate({
          where: { createdAt: { gte: windowStart, lt: windowReset } },
          _sum: { costRub: true },
        });
        const budgetGuard = evaluateBudgetGuardrail({
          spentTodayRub: usage._sum.costRub ?? 0,
          dailyBudgetRub:
            switchVal?.dailyBudgetRub ?? DEFAULT_DAILY_LLM_BUDGET_RUB,
        });
        if (
          switchVal?.enabled === false ||
          budgetGuard.mode === "KILL_SWITCH_TRIPPED"
        ) {
          if (
            budgetGuard.mode === "KILL_SWITCH_TRIPPED" &&
            switchVal?.enabled !== false
          ) {
            await ctx.db.$transaction(async (tx) => {
              const current = await tx.systemSetting.findUnique({
                where: { key: "enable_public_geo_radar" },
              });
              const currentValue = (current?.valueJson as
                { enabled?: boolean; dailyBudgetRub?: number } | undefined) ?? {
                enabled: true,
                dailyBudgetRub: DEFAULT_DAILY_LLM_BUDGET_RUB,
              };
              if (currentValue.enabled !== false) {
                await tx.systemSetting.upsert({
                  where: { key: "enable_public_geo_radar" },
                  update: { valueJson: { ...currentValue, enabled: false } },
                  create: {
                    key: "enable_public_geo_radar",
                    valueJson: {
                      enabled: false,
                      dailyBudgetRub:
                        currentValue.dailyBudgetRub ??
                        DEFAULT_DAILY_LLM_BUDGET_RUB,
                    },
                  },
                });
                await tx.actionQueueItem.create({
                  data: {
                    type: "KILL_SWITCH_TRIGGERED",
                    priority: 1,
                    title: "GEO-Радар отключён: дневной бюджет LLM исчерпан",
                    detailsJson: {
                      spentTodayRub: usage._sum.costRub ?? 0,
                      dailyBudgetRub:
                        currentValue.dailyBudgetRub ??
                        DEFAULT_DAILY_LLM_BUDGET_RUB,
                    },
                    entityRef: "enable_public_geo_radar",
                  },
                });
              }
            });
          }
          throw new TRPCError({
            code: "SERVICE_UNAVAILABLE",
            message: "GEO-Радар временно находится на техническом обновлении",
          });
        }

        reportData = {
          domain,
          geoVisibilityScore: 42,
          searchReadinessScore: 68,
          summary: `Экспресс-диагностика домена ${domain}: обнаружены точки роста для выхода из зависимости от платного аукциона.`,
          topGaps: [
            "Отсутствует структурированная разметка Schema.org для ответов Алисы и Яндекс Нейро",
            "Не настроен файл /llms.txt для индексации AI-агентами",
            "Нет интерактивного захвата сметы или AI-консультанта на первом экране",
          ],
          recommendedBundleUid: "bnd_004",
        };

        await ctx.db.geoRadarDomainCache.upsert({
          where: { domainNormalized: domain },
          update: {
            cachedResultJson: reportData as any,
            expiresAt: new Date(now.getTime() + 24 * 3600 * 1000),
          },
          create: {
            domainNormalized: domain,
            cachedResultJson: reportData as any,
            expiresAt: new Date(now.getTime() + 24 * 3600 * 1000),
          },
        });
      }

      const sanitizedPublic = sanitizePublicReportPayload(reportData);
      const hash = randomBytes(8).toString("hex");
      const expiresAt = new Date(now.getTime() + 14 * 24 * 3600 * 1000);

      const created = await ctx.db.sharedReport.create({
        data: {
          hash,
          domainNormalized: domain,
          userId: ctx.user?.id ?? null,
          publicReportJson: sanitizedPublic as any,
          internalLeadDossierJson: {
            domain,
            industrySlug: input.industrySlug ?? null,
            detectedNeeds: (reportData.topGaps as string[]) ?? [],
            createdAt: now.toISOString(),
          },
          expiresAt,
        },
      });

      return {
        hash: created.hash,
        report: sanitizedPublic,
        expiresAt: created.expiresAt,
      };
    }),

  getSharedReport: publicProcedure
    .input(z.object({ hash: z.string().length(16) }))
    .query(async ({ ctx, input }) => {
      const report = await ctx.db.sharedReport.findUnique({
        where: { hash: input.hash },
        select: {
          hash: true,
          domainNormalized: true,
          publicReportJson: true,
          expiresAt: true,
          createdAt: true,
        },
      });

      if (!report || report.expiresAt < new Date()) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Срок действия отчёта истёк или ссылка неверна",
        });
      }

      return {
        ...report,
        publicReportJson: sanitizePublicReportPayload(report.publicReportJson),
      };
    }),

  captureLeadFromTool: publicProcedure
    .input(CaptureLeadInputSchema)
    .mutation(async ({ ctx, input }) => {
      const activePrivacyDoc = await ctx.db.legalDocVersion.findFirst({
        where: { docType: "PRIVACY_POLICY_152FZ", isActive: true },
      });

      if (!activePrivacyDoc) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message:
            "Активная версия политики конфиденциальности не опубликована",
        });
      }

      const forwardedIp = ctx.headers
        .get("x-forwarded-for")
        ?.split(",")[0]
        ?.trim();
      const ipAddress =
        forwardedIp ??
        ctx.headers.get("cf-connecting-ip")?.trim() ??
        ctx.headers.get("x-real-ip")?.trim() ??
        (process.env.NODE_ENV !== "production" ? "127.0.0.1" : null);

      if (!ipAddress) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Не удалось зафиксировать IP-адрес согласия",
        });
      }

      const userAgent = (ctx.headers.get("user-agent") ?? "unknown").slice(
        0,
        256,
      );
      const subjectHash = createHash("sha256")
        .update(input.phoneOrTelegram.trim().toLowerCase())
        .digest("hex");
      const acceptedAt = new Date();
      const alertSource = input.reportHash ? "GEO_RADAR" : "CONSTRUCTOR";
      const alertReference = randomBytes(8).toString("hex");
      let actionQueueItemId: string | undefined;

      await ctx.db.$transaction(async (tx) => {
        await tx.consentLog.create({
          data: {
            userId: ctx.user?.id ?? null,
            subjectHash,
            docVersionId: activePrivacyDoc.id,
            ipAddress,
            userAgent,
            acceptedAt,
          },
        });

        if (input.reportHash) {
          const existing = await tx.sharedReport.findUnique({
            where: { hash: input.reportHash },
          });
          if (existing) {
            const prevDossier =
              (existing.internalLeadDossierJson as Record<string, unknown>) ??
              {};
            await tx.sharedReport.update({
              where: { hash: input.reportHash },
              data: {
                internalLeadDossierJson: {
                  ...prevDossier,
                  contactName: input.contactName,
                  phoneOrTelegram: input.phoneOrTelegram,
                  businessGoal: input.businessGoal ?? null,
                },
              },
            });
          }
        }

        const leadDetails = {
          reportHash: input.reportHash ?? null,
          businessGoal: input.businessGoal ?? null,
          telegramDeliveryStatus: "PENDING",
        };
        const leadQueueItem = await tx.actionQueueItem.create({
          data: {
            type: "NEW_HOT_LEAD",
            priority: 1,
            title: `Новый лид: ${input.contactName} (${input.phoneOrTelegram})`,
            detailsJson: leadDetails,
            entityRef: alertReference,
          },
        });
        actionQueueItemId = leadQueueItem.id;
      });

      try {
        await sendFounderTelegramAlert({
          source: alertSource,
          reference: alertReference,
        });
      } catch (error) {
        throw new TRPCError({
          code: "SERVICE_UNAVAILABLE",
          message:
            "Заявка сохранена, но уведомление владельцу не доставлено. Повторно отправьте заявку позже.",
          cause: error,
        });
      }

      if (actionQueueItemId) {
        await ctx.db.actionQueueItem.update({
          where: { id: actionQueueItemId },
          data: {
            detailsJson: {
              reportHash: input.reportHash ?? null,
              businessGoal: input.businessGoal ?? null,
              telegramDeliveryStatus: "SENT",
            },
          },
        });
      }

      return { ok: true, telegramAlertSent: true };
    }),
});
