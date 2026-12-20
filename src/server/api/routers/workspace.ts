import { randomBytes } from "node:crypto";
import { TRPCError } from "@trpc/server";
import {
  createTRPCRouter,
  createWorkspaceProcedure,
  paidWorkspaceProcedure,
} from "../trpc";
import {
  CreateInviteInputSchema,
  CreateOrderInvoiceInputSchema,
  MetricSnapshotSeriesInputSchema,
  RequestKnowledgeUploadInputSchema,
  WorkspaceIdInputSchema,
} from "../schemas";
import {
  buildPilotDashboardMetrics,
  PILOT_METRIC_KEYS,
} from "../../domain/metrics";
import {
  calculateEstimate,
  DEFAULT_PRICING_MULTIPLIERS,
  type PricingMultipliers,
} from "../../domain/pricing";

export const workspaceRouter = createTRPCRouter({
  getDashboardState: createWorkspaceProcedure("workspace:view_dashboard")
    .input(WorkspaceIdInputSchema)
    .query(async ({ ctx }) => {
      const now = new Date();
      const from = new Date(
        Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth(),
          now.getUTCDate() - 29,
        ),
      );
      const [
        projects,
        milestones,
        metrics,
        pilotSnapshots,
        knowledgeSources,
        invoices,
      ] = await Promise.all([
        ctx.db.clientProject.findMany({
          where: { workspaceId: ctx.workspace.id },
          orderBy: { createdAt: "desc" },
        }),
        ctx.db.projectMilestone.findMany({
          where: { project: { workspaceId: ctx.workspace.id } },
          include: { artifacts: true },
          orderBy: [{ projectId: "asc" }, { stepOrder: "asc" }],
        }),
        ctx.db.metricSnapshot.findMany({
          where: { workspaceId: ctx.workspace.id },
          orderBy: { recordedAt: "desc" },
          take: 60,
        }),
        ctx.db.metricSnapshot.findMany({
          where: {
            workspaceId: ctx.workspace.id,
            metricKey: { in: [...PILOT_METRIC_KEYS] },
            recordedAt: { gte: from, lte: now },
          },
          orderBy: { recordedAt: "desc" },
          select: { metricKey: true, metricValue: true, recordedAt: true },
        }),
        ctx.db.knowledgeSource.findMany({
          where: { workspaceId: ctx.workspace.id },
          orderBy: { createdAt: "desc" },
        }),
        ctx.db.billingInvoice.findMany({
          where: { workspaceId: ctx.workspace.id },
          orderBy: { createdAt: "desc" },
        }),
      ]);

      const hasLiveProduction = projects.some(
        (p) => p.status === "LIVE_PRODUCTION",
      );
      const hasActiveDelivery = projects.some(
        (p) =>
          p.status === "ACTIVE_DELIVERY" || p.status === "PAID_PROVISIONING",
      );

      const dashboardMode = hasLiveProduction
        ? "LIVE_ANALYTICS"
        : hasActiveDelivery
          ? "ACTIVE_DELIVERY"
          : ("LEAD_PRE_SALE" as const);

      return {
        dashboardMode,
        workspace: ctx.workspace,
        memberRole: ctx.memberRole,
        isImpersonating: ctx.isImpersonating,
        canEditMetrics:
          ctx.user.role === "SUPERADMIN" &&
          ctx.memberRole === "OWNER" &&
          !ctx.impersonatedWorkspaceId,
        projects,
        milestones,
        metrics,
        pilotMetrics: buildPilotDashboardMetrics(pilotSnapshots, from, now),
        knowledgeSources,
        invoices,
      };
    }),

  getMetricSnapshotSeries: createWorkspaceProcedure("workspace:view_dashboard")
    .input(MetricSnapshotSeriesInputSchema)
    .query(async ({ ctx, input }) => {
      const now = new Date();
      const to = input.to ?? now;
      const from =
        input.from ?? new Date(to.getTime() - 30 * 24 * 60 * 60 * 1000);

      if (from > to) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Дата начала должна быть раньше даты окончания",
        });
      }
      if (to.getTime() - from.getTime() > 90 * 24 * 60 * 60 * 1000) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Период выборки не может превышать 90 дней",
        });
      }

      return ctx.db.metricSnapshot.findMany({
        where: {
          workspaceId: ctx.workspace.id,
          metricKey: { in: input.metricKeys },
          recordedAt: { gte: from, lte: to },
        },
        orderBy: { recordedAt: "asc" },
      });
    }),

  createProjectAndInvoice: createWorkspaceProcedure("workspace:view_billing")
    .input(CreateOrderInvoiceInputSchema)
    .mutation(async ({ ctx, input }) => {
      const [
        services,
        bundles,
        multipliersSetting,
        taxModeSetting,
        lastPaidAudit,
      ] = await Promise.all([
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
        ctx.db.systemSetting.findUnique({ where: { key: "billing_tax_mode" } }),
        ctx.db.clientProject.findFirst({
          where: {
            workspaceId: ctx.workspace.id,
            status: { in: ["ACTIVE_DELIVERY", "LIVE_PRODUCTION"] },
          },
          orderBy: { startedAt: "desc" },
        }),
      ]);

      const multipliers =
        (multipliersSetting?.valueJson as PricingMultipliers | undefined) ??
        DEFAULT_PRICING_MULTIPLIERS;

      const estimate = calculateEstimate({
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
        upgradeCredit: input.applyUpgradeCredit
          ? {
              availableRub: ctx.workspace.upgradeCreditRub,
              eligiblePreviousPaidRub: lastPaidAudit?.totalAmountRub ?? 0,
              previousPaidAt: lastPaidAudit?.startedAt ?? null,
            }
          : undefined,
      });

      if (estimate.snapshot.finalTotalRub <= 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Выберите хотя бы одну услугу или пакет",
        });
      }

      const taxVal =
        (taxModeSetting?.valueJson as { mode?: "NPD" | "IP" } | undefined)
          ?.mode ?? "NPD";
      const providerType =
        taxVal === "NPD"
          ? input.payerInn
            ? "NPD_B2B_INVOICE"
            : "NPD_MANUAL_SBP"
          : input.payerInn
            ? "IP_B2B_EDO"
            : "YUKASSA_SBP";

      const invoiceNumber = `MIT3-${new Date().getFullYear()}-${randomBytes(3).toString("hex").toUpperCase()}`;
      const expiresAt = new Date(Date.now() + 5 * 24 * 3600 * 1000);

      const result = await ctx.db.$transaction(async (tx) => {
        if (estimate.snapshot.discountAppliedRub > 0) {
          await tx.clientWorkspace.update({
            where: { id: ctx.workspace.id },
            data: {
              upgradeCreditRub: {
                decrement: estimate.snapshot.discountAppliedRub,
              },
              ...(input.payerInn ? { inn: input.payerInn } : {}),
              ...(input.payerCompanyName
                ? { companyName: input.payerCompanyName }
                : {}),
            },
          });
        }

        const project = await tx.clientProject.create({
          data: {
            workspaceId: ctx.workspace.id,
            title:
              estimate.snapshot.bundle?.title ?? "Индивидуальный проект MIT3",
            status: "AWAITING_PAYMENT",
            scaleTier: input.scaleTier,
            infraTier: input.infraTier,
            selectedBundleUid: input.selectedBundleUid,
            totalAmountRub: estimate.snapshot.finalTotalRub,
            discountAppliedRub: estimate.snapshot.discountAppliedRub,
            priceSnapshotJson: estimate.snapshot as any,
          },
        });

        const invoice = await tx.billingInvoice.create({
          data: {
            invoiceNumber,
            workspaceId: ctx.workspace.id,
            projectId: project.id,
            taxRegime: taxVal,
            providerType,
            amountRub: estimate.snapshot.finalTotalRub,
            status: "ISSUED",
            payerRequisites: {
              inn: input.payerInn ?? null,
              companyName: input.payerCompanyName ?? null,
            },
            expiresAt,
          },
        });

        return { project, invoice };
      });

      return result;
    }),

  requestKnowledgeUploadUrl: paidWorkspaceProcedure
    .input(RequestKnowledgeUploadInputSchema)
    .mutation(async ({ ctx, input }) => {
      const existingCount = await ctx.db.knowledgeSource.count({
        where: { workspaceId: ctx.workspace.id },
      });

      if (existingCount >= 5) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Достигнут лимит 5 PDF-файлов на рабочее пространство",
        });
      }

      const s3Key = `knowledge/${ctx.workspace.id}/${Date.now()}-${randomBytes(4).toString("hex")}.pdf`;

      const source = await ctx.db.knowledgeSource.create({
        data: {
          workspaceId: ctx.workspace.id,
          fileName: input.fileName,
          s3Key,
          fileSizeByte: input.fileSizeByte,
          status: "UPLOADED",
        },
      });

      return {
        sourceId: source.id,
        s3Key,
        uploadUrl: `${process.env.S3_PUBLIC_ENDPOINT ?? "https://yandexcloud.net"}/${s3Key}`,
      };
    }),

  createTeamInvite: createWorkspaceProcedure(
    "workspace:manage_settings_and_invites",
  )
    .input(CreateInviteInputSchema)
    .mutation(async ({ ctx, input }) => {
      const token = randomBytes(16).toString("hex");
      const expiresAt = new Date(Date.now() + 7 * 24 * 3600 * 1000);

      const invite = await ctx.db.workspaceInvite.create({
        data: {
          workspaceId: ctx.workspace.id,
          invitedById: ctx.user.id,
          email: input.email ?? null,
          role: input.role,
          token,
          expiresAt,
        },
      });

      return {
        inviteId: invite.id,
        inviteUrl: `/invite/${invite.token}`,
        expiresAt: invite.expiresAt,
      };
    }),

  getWorkspaceSummary: createWorkspaceProcedure("workspace:view_dashboard")
    .input(WorkspaceIdInputSchema)
    .query(({ ctx }) => {
      return {
        workspace: ctx.workspace,
        memberRole: ctx.memberRole,
      };
    }),
});
