import type { Prisma, PrismaClient } from "@prisma/client";

export interface PlaybookMilestoneItem {
  stepOrder: number;
  title: string;
  offsetDays: number;
  checklist: string[];
}

export const NPD_ANNUAL_LIMIT_RUB = 2_400_000;
export const NPD_ALERT_THRESHOLD_RATIO = 0.8;

export function calculateNpdLimitStatus(currentTotalRub: number, addedAmountRub: number) {
  const newTotalRub = currentTotalRub + addedAmountRub;
  const thresholdRub = Math.floor(NPD_ANNUAL_LIMIT_RUB * NPD_ALERT_THRESHOLD_RATIO);
  const isWarningReached = newTotalRub >= thresholdRub;
  const isLimitExceeded = newTotalRub > NPD_ANNUAL_LIMIT_RUB;

  return {
    newTotalRub,
    thresholdRub,
    isWarningReached,
    isLimitExceeded,
    remainingRub: Math.max(0, NPD_ANNUAL_LIMIT_RUB - newTotalRub),
  };
}

export async function finalizePaidInvoiceAndProvision(
  db: PrismaClient,
  params: {
    invoiceId: string;
    paidAt?: Date;
  }
): Promise<{
  status: "PROVISIONED" | "ALREADY_PROCESSED" | "PROVISIONING_FAILED";
  projectId: string;
  npdWarningTriggered: boolean;
}> {
  const paidAt = params.paidAt ?? new Date();

  const txOutcome = await db.$transaction(async (tx) => {
    const invoice = await tx.billingInvoice.findUnique({
      where: { id: params.invoiceId },
      include: {
        project: true,
        workspace: true,
      },
    });

    if (!invoice) {
      throw new Error(`Invoice not found: ${params.invoiceId}`);
    }

    if (invoice.status === "PAID") {
      return {
        alreadyProcessed: true,
        projectId: invoice.projectId,
        workspaceId: invoice.workspaceId,
        selectedBundleUid: invoice.project.selectedBundleUid,
        npdWarningTriggered: false,
      };
    }

    await tx.billingInvoice.update({
      where: { id: invoice.id },
      data: { status: "PAID", paidAt },
    });

    let earnedUpgradeCreditRub = 0;
    if (invoice.project.selectedBundleUid) {
      const bnd = await tx.serviceBundle.findUnique({
        where: { uid: invoice.project.selectedBundleUid },
        select: { isOneTimeAudit: true },
      });
      if (bnd?.isOneTimeAudit) {
        earnedUpgradeCreditRub = Math.floor(invoice.amountRub * 0.5);
      }
    }

    await tx.clientWorkspace.update({
      where: { id: invoice.workspaceId },
      data: {
        isPaidActive: true,
        ...(earnedUpgradeCreditRub > 0
          ? { upgradeCreditRub: { increment: earnedUpgradeCreditRub } }
          : {}),
      },
    });

    await tx.clientProject.update({
      where: { id: invoice.projectId },
      data: {
        status: "PAID_PROVISIONING",
        startedAt: paidAt,
      },
    });

    let npdWarningTriggered = false;
    if (invoice.taxRegime === "NPD") {
      const year = paidAt.getFullYear();
      const ledger = await tx.taxPeriodLedger.upsert({
        where: { year_taxRegime: { year, taxRegime: "NPD" } },
        update: {},
        create: { year, taxRegime: "NPD", totalIncomeRub: 0, limitAlertSent: false },
      });

      const limitCheck = calculateNpdLimitStatus(ledger.totalIncomeRub, invoice.amountRub);
      const shouldSendAlert = limitCheck.isWarningReached && !ledger.limitAlertSent;

      await tx.taxPeriodLedger.update({
        where: { id: ledger.id },
        data: {
          totalIncomeRub: limitCheck.newTotalRub,
          ...(shouldSendAlert ? { limitAlertSent: true } : {}),
        },
      });

      if (shouldSendAlert) {
        npdWarningTriggered = true;
        await tx.actionQueueItem.create({
          data: {
            type: "NPD_LIMIT_WARNING",
            priority: 1,
            title: `Внимание: выручка Самозанятого достигла ${limitCheck.newTotalRub.toLocaleString("ru-RU")} ₽ (порог 80%)`,
            detailsJson: {
              year,
              newTotalRub: limitCheck.newTotalRub,
              limitRub: NPD_ANNUAL_LIMIT_RUB,
              remainingRub: limitCheck.remainingRub,
            },
            entityRef: ledger.id,
          },
        });
      }
    }

    return {
      alreadyProcessed: false,
      projectId: invoice.projectId,
      workspaceId: invoice.workspaceId,
      selectedBundleUid: invoice.project.selectedBundleUid,
      npdWarningTriggered,
    };
  });

  if (txOutcome.alreadyProcessed) {
    return {
      status: "ALREADY_PROCESSED",
      projectId: txOutcome.projectId,
      npdWarningTriggered: false,
    };
  }

  const provResult = await executeZeroTouchProvisioning(db, {
    projectId: txOutcome.projectId,
    selectedBundleUid: txOutcome.selectedBundleUid,
    startedAt: paidAt,
  });

  return {
    status: provResult.ok ? "PROVISIONED" : "PROVISIONING_FAILED",
    projectId: txOutcome.projectId,
    npdWarningTriggered: txOutcome.npdWarningTriggered,
  };
}

export async function executeZeroTouchProvisioning(
  db: PrismaClient,
  params: {
    projectId: string;
    selectedBundleUid: string | null;
    startedAt: Date;
  }
): Promise<{ ok: boolean; error?: string }> {
  const existingRun = await db.provisioningRun.findUnique({
    where: { projectId: params.projectId },
  });

  if (existingRun && existingRun.status === "SUCCESS") {
    return { ok: true };
  }

  try {
    let milestonesToCreate: PlaybookMilestoneItem[] = [
      {
        stepOrder: 1,
        title: "Стартовый брифинг и фиксация ТЗ",
        offsetDays: 2,
        checklist: ["Реквизиты и контакты ответственного", "Доступы к текущим ресурсам"],
      },
      {
        stepOrder: 2,
        title: "Реализация и сдача результата по смете",
        offsetDays: 7,
        checklist: [],
      },
    ];
    let playbookId: string | null = null;

    if (params.selectedBundleUid) {
      const bundle = await db.serviceBundle.findUnique({
        where: { uid: params.selectedBundleUid },
        include: { playbook: true },
      });

      if (!bundle || !bundle.playbook) {
        throw new Error(`Missing ProvisioningPlaybook for bundle: ${params.selectedBundleUid}`);
      }

      playbookId = bundle.playbook.id;
      milestonesToCreate = bundle.playbook.milestonesTemplate as unknown as PlaybookMilestoneItem[];
    }

    await db.$transaction(async (tx) => {
      await tx.projectMilestone.deleteMany({ where: { projectId: params.projectId } });

      for (const m of milestonesToCreate) {
        const dueAt = new Date(params.startedAt.getTime() + m.offsetDays * 24 * 3600 * 1000);
        await tx.projectMilestone.create({
          data: {
            projectId: params.projectId,
            stepOrder: m.stepOrder,
            title: m.title,
            status: m.checklist && m.checklist.length > 0 ? "AWAITING_CLIENT_INPUT" : "IN_PROGRESS",
            clientChecklist: (m.checklist ?? []) as Prisma.InputJsonValue,
            dueAt,
          },
        });
      }

      await tx.clientProject.update({
        where: { id: params.projectId },
        data: { status: "ACTIVE_DELIVERY" },
      });

      await tx.provisioningRun.upsert({
        where: { projectId: params.projectId },
        update: { playbookId, status: "SUCCESS", errorMessage: null, executedAt: new Date() },
        create: { projectId: params.projectId, playbookId, status: "SUCCESS" },
      });
    });

    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown provisioning error";

    await db.$transaction(async (tx) => {
      await tx.provisioningRun.upsert({
        where: { projectId: params.projectId },
        update: { status: "FAILED", errorMessage: message, executedAt: new Date() },
        create: { projectId: params.projectId, status: "FAILED", errorMessage: message },
      });

      await tx.actionQueueItem.create({
        data: {
          type: "PROVISIONING_FAILED",
          priority: 1,
          title: `Сбой авто-настройки ЛК для проекта ${params.projectId}`,
          detailsJson: { projectId: params.projectId, error: message },
          entityRef: params.projectId,
        },
      });
    });

    return { ok: false, error: message };
  }
}
