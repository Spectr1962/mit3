import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { controlPlaneProcedure, createTRPCRouter } from "../trpc";
import {
  ApplyCatalogPricesInputSchema,
  ToggleSystemSettingInputSchema,
  UpsertMetricSnapshotInputSchema,
} from "../schemas";
import {
  calculatePricingDryRunDiff,
  checkLifecycleCascadeGuard,
} from "../../domain/pricing";
import { extractIpSubnet } from "../../domain/security";

export const controlPlaneRouter = createTRPCRouter({
  listMetricWorkspaces: controlPlaneProcedure.query(({ ctx }) =>
    ctx.db.clientWorkspace.findMany({
      select: { id: true, companyName: true, slug: true },
      orderBy: [{ companyName: "asc" }, { slug: "asc" }],
    }),
  ),

  getDayConsole: controlPlaneProcedure.query(async ({ ctx }) => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const [actionQueue, todayRevenueAgg, todayAiCostAgg, npdLedger, settings] =
      await Promise.all([
        ctx.db.actionQueueItem.findMany({
          where: { status: "OPEN" },
          orderBy: [{ priority: "asc" }, { createdAt: "asc" }],
        }),
        ctx.db.billingInvoice.aggregate({
          where: { status: "PAID", paidAt: { gte: startOfDay } },
          _sum: { amountRub: true },
        }),
        ctx.db.aiUsageLog.aggregate({
          where: { createdAt: { gte: startOfDay } },
          _sum: { costRub: true },
        }),
        ctx.db.taxPeriodLedger.findUnique({
          where: {
            year_taxRegime: {
              year: new Date().getFullYear(),
              taxRegime: "NPD",
            },
          },
        }),
        ctx.db.systemSetting.findMany(),
      ]);

    const todayRevenueRub = todayRevenueAgg._sum.amountRub ?? 0;
    const todayAiCostRub = Math.round(todayAiCostAgg._sum.costRub ?? 0);

    return {
      canEditMetrics: !ctx.impersonatedWorkspaceId,
      actionQueue,
      financialPulse: {
        todayRevenueRub,
        todayAiCostRub,
        todayNetMarginRub: todayRevenueRub - todayAiCostRub,
        npdAnnualIncomeRub: npdLedger?.totalIncomeRub ?? 0,
        npdAnnualLimitRub: 2400000,
      },
      settings,
    };
  }),

  previewAndApplyCatalogPrices: controlPlaneProcedure
    .input(ApplyCatalogPricesInputSchema)
    .mutation(async ({ ctx, input }) => {
      const [services, bundles] = await Promise.all([
        ctx.db.serviceItem.findMany(),
        ctx.db.serviceBundle.findMany({
          include: {
            items: { include: { service: { select: { uid: true } } } },
          },
        }),
      ]);

      const diffs = calculatePricingDryRunDiff({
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
        newServicePrices: input.newServicePrices,
        newBundlePrices: input.newBundlePrices,
      });

      if (input.dryRunOnly) {
        return { applied: false, diffs };
      }

      await ctx.db.$transaction(async (tx) => {
        for (const item of diffs) {
          if (item.kind === "SERVICE") {
            await tx.serviceItem.update({
              where: { uid: item.uid },
              data: { basePriceRub: item.newPriceRub },
            });
          } else {
            await tx.serviceBundle.update({
              where: { uid: item.uid },
              data: { basePriceRub: item.newPriceRub },
            });
          }
        }

        await tx.adminAuditLog.create({
          data: {
            actorUserId: ctx.user.id,
            actionType: "CATALOG_PRICES_UPDATED",
            ipSubnet: extractIpSubnet(ctx.headers.get("x-forwarded-for")),
            userAgent: (ctx.headers.get("user-agent") ?? "unknown").slice(
              0,
              256,
            ),
            metadata: { changedCount: diffs.length, diffs: diffs as any },
          },
        });
      });

      return { applied: true, diffs };
    }),

  archiveService: controlPlaneProcedure
    .input(z.object({ serviceUid: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const bundles = await ctx.db.serviceBundle.findMany({
        include: { items: { include: { service: { select: { uid: true } } } } },
      });

      const guard = checkLifecycleCascadeGuard(
        input.serviceUid,
        bundles.map((b) => ({
          uid: b.uid,
          title: b.title,
          basePriceRub: b.basePriceRub,
          slaDays: b.slaDays,
          isOneTimeAudit: b.isOneTimeAudit,
          isActive: b.status === "ACTIVE",
          serviceUids: b.items.map((i) => i.service.uid),
        })),
      );

      if (!guard.canArchive) {
        throw new TRPCError({
          code: "CONFLICT",
          message: `Услуга входит в активные пакеты: ${guard.blockingBundles.map((b) => b.uid).join(", ")}`,
        });
      }

      await ctx.db.serviceItem.update({
        where: { uid: input.serviceUid },
        data: { status: "ARCHIVED" },
      });

      return { archived: true };
    }),

  toggleSystemSetting: controlPlaneProcedure
    .input(ToggleSystemSettingInputSchema)
    .mutation(async ({ ctx, input }) => {
      const updated = await ctx.db.systemSetting.upsert({
        where: { key: input.key },
        update: { valueJson: input.valueJson as any },
        create: { key: input.key, valueJson: input.valueJson as any },
      });

      await ctx.db.adminAuditLog.create({
        data: {
          actorUserId: ctx.user.id,
          actionType: "SYSTEM_SETTING_UPDATED",
          targetId: input.key,
          ipSubnet: extractIpSubnet(ctx.headers.get("x-forwarded-for")),
          userAgent: (ctx.headers.get("user-agent") ?? "unknown").slice(0, 256),
          metadata: input.valueJson as any,
        },
      });

      return updated;
    }),

  resolveActionItem: controlPlaneProcedure
    .input(z.object({ id: z.string().cuid() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.actionQueueItem.update({
        where: { id: input.id },
        data: { status: "RESOLVED", resolvedAt: new Date() },
      });
    }),

  upsertMetricSnapshot: controlPlaneProcedure
    .input(UpsertMetricSnapshotInputSchema)
    .mutation(async ({ ctx, input }) => {
      const workspace = await ctx.db.clientWorkspace.findUnique({
        where: { id: input.workspaceId },
        select: { id: true },
      });

      if (!workspace) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Рабочее пространство не найдено",
        });
      }

      const recordedAt = input.recordedAt ?? new Date();
      if (recordedAt.getTime() > Date.now() + 5 * 60 * 1000) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Дата записи не может быть более чем на 5 минут в будущем",
        });
      }

      return ctx.db.$transaction(async (tx) => {
        const snapshot = await tx.metricSnapshot.create({
          data: {
            workspaceId: workspace.id,
            metricKey: input.metricKey,
            metricValue: input.metricValue,
            sourceTag: "manual_cp",
            recordedAt,
          },
        });

        await tx.adminAuditLog.create({
          data: {
            actorUserId: ctx.user.id,
            actionType: "METRIC_SNAPSHOT_UPSERTED",
            targetId: workspace.id,
            ipSubnet: extractIpSubnet(ctx.headers.get("x-forwarded-for")),
            userAgent: (ctx.headers.get("user-agent") ?? "unknown").slice(
              0,
              256,
            ),
            metadata: {
              metricKey: input.metricKey,
              metricValue: input.metricValue,
              sourceTag: "manual_cp",
              recordedAt: recordedAt.toISOString(),
            },
          },
        });

        return snapshot;
      });
    }),
});
