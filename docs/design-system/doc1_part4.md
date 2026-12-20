
---

## БЛОК 4. ОПЕРАЦИОННЫЙ ПУЛЬТ ВЛАДЕЛЬЦА (`/workspace/cp`) И УВЕДОМЛЕНИЯ

### 4.1. NpdLimitGauge
- **Назначение:** Контроль годового лимита Самозанятого (НПД) `2 400 000 ₽` с цветовой отсечкой предупреждения на 80% (`1 920 000 ₽`) и детализацией налога 4% / 6%.
- **TypeScript API:**

```ts
export interface NpdLimitGaugeProps {
  readonly year: number;
  readonly currentIncomeRub: number;
  readonly warningThresholdRub: number;
  readonly hardLimitRub: number;
  readonly accruedTax4PercentRub: number;
  readonly accruedTax6PercentRub: number;
}
```

- **Визуальная анатомия:** Карточка `bg-surface-card border border-border-hairline rounded-(--radius-card) p-5`. Прогресс-бар (`h-3 rounded-full bg-surface-elevated overflow-hidden relative`): заливка `bg-accent-primary` до 80%, переход в `bg-status-warning` при `>= 1 920 000 ₽` и `bg-status-error` при `>= 95%`. Вертикальная риска на 80%. Суммы строго в `tabular-price`.
- **A11y:** `role="progressbar"`, `aria-valuenow`, `aria-valuemin={0}`, `aria-valuemax={2400000}`.

### 4.2. TaxModeSwitchWithDryRun
- **Назначение:** Тумблер переключения налогового режима `НПД <-> ИП + ЮKassa/СБП + ЭДО (УПД)` в `/workspace/cp` с обязательным превью `Dry-Run Diff`.
- **TypeScript API:**

```ts
export interface DryRunDiffItem {
  readonly entity: string;
  readonly field: string;
  readonly beforeValue: string;
  readonly afterValue: string;
}

export interface TaxModeSwitchWithDryRunProps {
  readonly currentMode: "NPD" | "IP_USN";
  readonly isLoadingDiff: boolean;
  readonly diffPreview: readonly DryRunDiffItem | null;
  readonly onRequestDryRun: (targetMode: "NPD" | "IP_USN") => Promise<void>;
  readonly onConfirmApply: (targetMode: "NPD" | "IP_USN") => Promise<void>;
  readonly onCancelDryRun: () => void;
}
```

- **Визуальная анатомия:** При клике открывает `Centered Dialog` (`bg-surface-overlay z-(--z-sheet-content) rounded-(--radius-sheet) p-5`) с таблицей `Dry-Run Diff`: «Было» (`bg-status-error-soft text-status-error`) -> «Станет» (`bg-status-success-soft text-status-success`).
- **Haptic & A11y:** `useHaptic("warning")` при открытии; `useHaptic("success")` при подтверждении.

### 4.3. ActionQueueCard, KillSwitchPanel и SystemNotificationStack
- **Назначение:** Лента срочных отклонений `Management by Exception`, аварийные рубильники LLM (`1 500 ₽/сутки`) и трёхуровневый стек уведомлений.
- **TypeScript API:**

```ts
import type { SystemNotification } from "@/types/design-system";

export interface ExceptionQueueItem {
  readonly id: string;
  readonly severity: "critical" | "warning";
  readonly category: "FINOPS_LLM" | "NPD_THRESHOLD" | "PROVISIONING_FAIL" | "COMPLIANCE_38FZ";
  readonly title: string;
  readonly description: string;
  readonly createdAtIso: string;
  readonly primaryActionLabel: string;
}

export interface KillSwitchState {
  readonly id: "llm_global" | "demo_sandbox" | "auto_provisioning";
  readonly label: string;
  readonly isActive: boolean;
  readonly dailySpendRub?: number;
  readonly dailyLimitRub?: number;
}

export interface SystemNotificationStackProps {
  readonly isOffline: boolean;
  readonly outboxPendingCount: number;
  readonly activeToast: SystemNotification | null;
  readonly onDismissToast: (id: string) => void;
  readonly onTriggerToastAction?: (id: string) => void;
}
```

- **Визуальная анатомия:** `ActionQueueCard` (`bg-surface-card border-l-4 border-l-status-error` или `border-l-status-warning`). `KillSwitchPanel` (индикатор расхода LLM по МСК в `tabular-price`). `SystemNotificationStack`: `Priority 1` (Offline баннер сверху), `Priority 2` (`Inline Alert` сметы), `Priority 3` (максимум 1 активный `Toast` в `.ds-toast-viewport` над клавиатурой через `--ds-vv-offset-bottom`).
