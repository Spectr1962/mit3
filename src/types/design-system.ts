export type ThemePreference = "mix" | "auto" | "light" | "dark";
export type ResolvedTheme = "mix" | "light" | "dark";

export type BusinessScaleTier = "T1_Solo" | "T2_Small" | "T3_Medium" | "T4_Enterprise";
export type InfrastructureTier = "I0_Zero" | "I1_Basic" | "I2_Pro" | "I3_Enterprise";

export type HapticPattern = "light" | "medium" | "success" | "warning";

export type EstimateLineStatus = "selected" | "included-in-bundle" | "auto-prerequisite";

export interface EstimateLineItemState {
  readonly unitId: string;
  readonly status: EstimateLineStatus;
  readonly quantity: number;
  readonly parentBundleId?: string;
  readonly wasSelectedBeforeBundle?: boolean;
  readonly lockedReason?: string;
}

export const BUSINESS_SCALE_COPY: Record<
  BusinessScaleTier,
  { label: string; shortBadge: string; hint: string }
> = {
  T1_Solo: {
    label: "Микробизнес / Старт",
    shortBadge: "T1 · Старт",
    hint: "Базовый запуск и проверка спроса",
  },
  T2_Small: {
    label: "Малый бизнес (1–15 чел.)",
    shortBadge: "T2 · Малый",
    hint: "Рост потока заявок и автоматизация",
  },
  T3_Medium: {
    label: "Средний бизнес / Сеть",
    shortBadge: "T3 · Средний",
    hint: "Масштабирование каналов и сквозная аналитика",
  },
  T4_Enterprise: {
    label: "Крупный бизнес / Холдинг",
    shortBadge: "T4 · Крупный",
    hint: "Индивидуальная архитектура и SLA",
  },
} as unknown as Record<BusinessScaleTier, { label: string; shortBadge: string; hint: string }>;

export const INFRASTRUCTURE_COPY: Record<
  InfrastructureTier,
  { label: string; shortBadge: string; hint: string }
> = {
  I0_Zero: {
    label: "Без текущей инфраструктуры",
    shortBadge: "I0 · С нуля",
    hint: "Запуск с чистого листа",
  },
  I1_Basic: {
    label: "Базовый сайт / Соцсети",
    shortBadge: "I1 · База",
    hint: "Есть посадочная страница или группы",
  },
  I2_Pro: {
    label: "Активная CRM и реклама",
    shortBadge: "I2 · CRM",
    hint: "Интеграция с amoCRM / Битрикс24",
  },
  I3_Enterprise: {
    label: "Сквозная аналитика и ERP",
    shortBadge: "I3 · ERP",
    hint: "Сложный контур учёта и коллтрекинг",
  },
};
