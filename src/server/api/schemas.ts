import { z } from "zod";

export const ScaleTierSchema = z.enum(["T1_MICRO", "T2_SMALL", "T3_MEDIUM", "T4_ENTERPRISE"]);
export const InfraTierSchema = z.enum(["I0_NONE", "I1_BASIC", "I2_CUSTOM", "I3_HIGHLOAD"]);
export const WorkspaceRoleSchema = z.enum(["OWNER", "MARKETER", "ACCOUNTANT"]);
export const TaxRegimeSchema = z.enum(["NPD", "IP"]);

export const CalculateEstimateInputSchema = z.object({
  selectedBundleUid: z.string().min(1).nullable(),
  selectedServiceUids: z.array(z.string().min(1)).max(50),
  scaleTier: ScaleTierSchema,
  infraTier: InfraTierSchema,
  workspaceId: z.string().cuid().optional(),
});

export const RunGeoRadarInputSchema = z.object({
  domainUrl: z.string().min(3).max(255),
  industrySlug: z.string().optional(),
});

export const CaptureLeadInputSchema = z.object({
  reportHash: z.string().length(16).optional(),
  contactName: z.string().min(1).max(120),
  phoneOrTelegram: z.string().min(4).max(120),
  businessGoal: z.string().max(1000).optional(),
  acceptedPrivacyPolicy: z.literal(true),
  acceptedMarketing: z.boolean().default(false),
});

export const WorkspaceIdInputSchema = z.object({
  workspaceId: z.string().cuid(),
});

export const PilotMetricKeySchema = z.enum([
  "visits",
  "applications",
  "yandex_position",
  "google_position",
  "geo_visibility",
  "qualified_leads",
  "cpl_rub",
  "geo_index",
  "dialogs_count",
  "avg_response_sec",
]);

export const UpsertMetricSnapshotInputSchema = z
  .object({
    workspaceId: z.string().cuid(),
    metricKey: PilotMetricKeySchema,
    metricValue: z.number().finite().nonnegative(),
    recordedAt: z
      .date()
      .refine((date) => date.getTime() <= Date.now() + 5 * 60 * 1000, {
        message: "Дата записи не может быть более чем на 5 минут в будущем",
      })
      .optional(),
  })
  .superRefine(({ metricKey, metricValue }, ctx) => {
    const isPosition = metricKey === "yandex_position" || metricKey === "google_position";
    const isGeoMetric = metricKey === "geo_visibility" || metricKey === "geo_index";

    if (isPosition && (metricValue < 1 || metricValue > 100)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["metricValue"],
        message: "Позиция должна быть в диапазоне от 1 до 100",
      });
    }

    if (isGeoMetric && metricValue > 100) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["metricValue"],
        message: "GEO-метрика должна быть в диапазоне от 0 до 100",
      });
    }
  });

export const MetricSnapshotSeriesInputSchema = z
  .object({
    workspaceId: z.string().cuid(),
    metricKeys: z.array(PilotMetricKeySchema).min(1).max(10),
    from: z.date().optional(),
    to: z
      .date()
      .refine((date) => date.getTime() <= Date.now() + 5 * 60 * 1000, {
        message: "Дата окончания не может быть более чем на 5 минут в будущем",
      })
      .optional(),
  })
  .superRefine(({ from, to }, ctx) => {
    const futureLimit = Date.now() + 5 * 60 * 1000;
    if (from && from.getTime() > futureLimit) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["from"],
        message: "Дата начала не может быть более чем на 5 минут в будущем",
      });
    }

    if (from && to && from > to) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["from"],
        message: "Дата начала должна быть раньше даты окончания",
      });
    }

    if (from && to && to.getTime() - from.getTime() > 90 * 24 * 60 * 60 * 1000) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["from"],
        message: "Период выборки не может превышать 90 дней",
      });
    }
  });

export const CreateOrderInvoiceInputSchema = z.object({
  workspaceId: z.string().cuid(),
  selectedBundleUid: z.string().min(1).nullable(),
  selectedServiceUids: z.array(z.string().min(1)).max(50),
  scaleTier: ScaleTierSchema,
  infraTier: InfraTierSchema,
  payerInn: z.string().regex(/^\d{10}(\d{2})?$/).optional(),
  payerCompanyName: z.string().max(250).optional(),
  applyUpgradeCredit: z.boolean().default(true),
  acceptedOffer: z.literal(true),
});

export const RequestKnowledgeUploadInputSchema = z.object({
  workspaceId: z.string().cuid(),
  fileName: z.string().min(1).max(200).endsWith(".pdf"),
  fileSizeByte: z.number().int().positive().max(15 * 1024 * 1024),
});

export const CreateInviteInputSchema = z.object({
  workspaceId: z.string().cuid(),
  email: z.string().email().optional(),
  role: z.enum(["MARKETER", "ACCOUNTANT"]),
});

export const ApplyCatalogPricesInputSchema = z.object({
  newServicePrices: z.record(z.string(), z.number().int().positive()),
  newBundlePrices: z.record(z.string(), z.number().int().positive()),
  dryRunOnly: z.boolean().default(true),
});

export const ToggleSystemSettingInputSchema = z.object({
  key: z.enum([
    "enable_public_geo_radar",
    "enable_niche_ai_demos",
    "enable_drip_feed_cron",
    "billing_tax_mode",
    "daily_llm_budget_rub",
  ]),
  valueJson: z.record(z.string(), z.unknown()),
});
