
---

## БЛОК 2. КАТАЛОГ И КОНСТРУКТОР СМЕТ (L1–L4)

### 2.1. CategoryNavL1L2
- **Назначение:** Навигация по дереву L1 (Макро-сектор / Направление) -> L2 (Подкатегория) с защитой от жеста Swipe Back в iOS Safari и закреплением панели активных фильтров.
- **TypeScript API:**

```ts
export interface CategoryNode {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly count: number;
}

export interface CategoryNavL1L2Props {
  readonly l1Categories: readonly CategoryNode[];
  readonly selectedL1Id: string | "all";
  readonly l2Categories: readonly CategoryNode[];
  readonly selectedL2Id: string | "all";
  readonly totalFilteredCount: number;
  readonly onSelectL1: (id: string | "all") => void;
  readonly onSelectL2: (id: string | "all") => void;
  readonly onResetAll: () => void;
}
```

- **Визуальная анатомия и токены:**
  - На мобильных L1 — стеклянный селектор (`liquid-glass rounded-full px-4 min-h-(--ds-control-min-h)`) в шапке секции; на десктопе — левый вертикальный сайдбар `w-64 shrink-0`.
  - Лента L2: `flex items-center gap-2 overflow-x-auto px-4 md:px-0 horizontal-scroll-safe` с градиентным фейдом по краям. Чипсы L2: `rounded-full px-3.5 min-h-[2.25rem] text-caption whitespace-nowrap touch-target`. Активный чипс: `bg-accent-primary text-text-inverse`, неактивный: `bg-surface-card border border-border-hairline text-text-secondary`.
  - На десктопе (`lg:flex`) добавляются кнопки-стрелки прокрутки и обработчик `onWheel` для горизонтального скролла колесом мыши.
  - При активном фильтре закрепляется строка контекста: `Breadcrumbs + «Сбросить всё» + «Найдено: N»`.
- **Haptic & A11y:** `useHaptic("light")` при смене L1/L2; `role="tablist"` для чипсов L2.

### 2.2. ServiceUnitCard
- **Назначение:** Виртуализированная непрозрачная карточка юнита L4 (до 105 позиций) с 4 статусами сметы, дедупликацией внутри бандла и блокировкой обязательной CRM (`itm_00007`).
- **TypeScript API:**

```ts
import type { EstimateLineStatus } from "@/types/design-system";

export interface ServiceUnitCardProps {
  readonly unitId: string;
  readonly l3GroupTitle: string;
  readonly title: string;
  readonly basePriceRub: number;
  readonly calculatedPriceRub: number;
  readonly unitLabel: string;
  readonly status: EstimateLineStatus;
  readonly quantity: number;
  readonly parentBundleTitle?: string;
  readonly isMandatoryCrm?: boolean;
  readonly onIncrement: (unitId: string) => void;
  readonly onDecrement: (unitId: string) => void;
  readonly onOpenDetails: (unitId: string) => void;
  readonly onConfirmHasCrm?: () => void;
}
```

- **Визуальная анатомия и токены:**
  - Контейнер: `virtual-unit-card bg-surface-card border border-border-hairline rounded-(--radius-card) p-3 md:p-4 flex flex-col justify-between gap-3` (строго непрозрачный, `liquid-glass` запрещён).
  - Формула концентричности: `--radius-card` (`22px`) минус `p-3` (`12px`) = `--radius-control` (`10px`).
  - Progressive Disclosure (`328px`): надзаголовок L3 (`text-micro text-text-muted uppercase`), заголовок (`text-body font-medium line-clamp-2`), цена (`tabular-price font-semibold whitespace-nowrap`) и степпер. Детали открываются в `ResponsiveSheet`.
  - Статусы `EstimateLineStatus`: `available` (кнопка `+ Добавить`), `selected` (`border-accent-primary/50`, активный степпер), `included-in-bundle` (бейдж `bg-status-success-soft text-status-success`, `aria-disabled="true"`), `auto-prerequisite` (иконка `Lock`, бейдж `bg-status-warning-soft text-status-warning` и кнопка «У меня уже есть CRM»).
- **Haptic & A11y:** `useHaptic("medium")` на шаге степпера; `useHaptic("warning")` при попытке удалить CRM.

### 2.3. BundleRecommendationBanner
- **Назначение:** Динамическая подсказка перехода на готовый пакет (`bnd_001–008`) при совпадении `>= 70%`, с расчётом экономии и защитой `wasSelectedBeforeBundle`.
- **TypeScript API:**

```ts
export interface BundleRecommendationBannerProps {
  readonly bundleId: string;
  readonly bundleSlug: string;
  readonly bundleTitle: string;
  readonly matchPercent: number;
  readonly individualSumRub: number;
  readonly bundlePriceRub: number;
  readonly savingsRub: number;
  readonly upgradeCreditRub?: number;
  readonly onApplyBundle: (bundleId: string) => void;
  readonly onDismiss: (bundleId: string) => void;
}
```

- **Визуальная анатомия:** Непрозрачная карточка `bg-surface-card border-2 border-accent-primary/40 rounded-(--radius-card) p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3`. Бейдж выгоды: `bg-status-success-soft text-status-success tabular-price font-semibold`.
- **Haptic & A11y:** `useHaptic("success")` при применении пакета; `role="region"` с `aria-live="polite"`.

### 2.4. EstimateSummaryDrawer
- **Назначение:** Интерактивная сводка сметы с поддержкой Upgrade Credit, каскадного пересчёта зависимостей, экспорта в Print Light (PDF-смета) и адаптацией под 5 экранов.
- **TypeScript API:**

```ts
import type { EstimateLineItemState } from "@/types/design-system";

export interface EstimateSummaryDrawerProps {
  readonly items: readonly EstimateLineItemState;
  readonly subtotalRub: number;
  readonly discountRub: number;
  readonly totalRub: number;
  readonly estimatedTimelineDays: number;
  readonly hasCascadeWarning?: string;
  readonly onRemoveItem: (unitId: string) => void;
  readonly onRemoveBundle: (bundleId: string) => void;
  readonly onProceedToCheckout: () => void;
  readonly onShareEstimate: () => void;
  readonly onPrintPdf: () => void;
}
```

- **Поведение на 5 классах экранов:**
  - `360–430px` (Portrait): Сворачиваемый `FloatingSummaryBar` (`fixed bottom-[calc(var(--ds-tab-bar-h)+1rem+env(safe-area-inset-bottom))] inset-x-4 z-(--z-floating) liquid-glass rounded-(--radius-card) p-3`). Сумма в `tabular-price whitespace-nowrap` (защита `1 450 000 ₽` на `360px`). По тапу раскрывает `Bottom Sheet` (`detents 50% / 92%`).
  - `568–932px` (Landscape): Компактный бейдж с суммой в `Top App Bar`.
  - `768–1024px` (iPadOS): Правая колонка (`40%`) в `Master-Detail`.
  - `1280px+` (Desktop): Правая `sticky top-[calc(var(--ds-top-bar-h)+1.5rem)]` колонка `bg-surface-card border border-border-hairline rounded-(--radius-card) p-5`.
  - `@media print`: Режим `Document Print Mode` (фон `#FFFFFF`, реквизиты, дисклеймер ст. 437 ГК РФ, QR-код на конфигурацию).
- **Haptic & A11y:** `aria-live="polite"` на контейнере итоговой суммы; `useHaptic("medium")` при раскрытии шторки.

### 2.5. QualifierPills
- **Назначение:** Перевод технических кодов БД (`T1_Solo–T4_Enterprise`, `I0_Zero–I3_Enterprise`) в человекочитаемые бизнес-лейблы с поповером `(i)` через React Portal.
- **TypeScript API:**

```ts
import type { BusinessScaleTier, InfrastructureTier } from "@/types/design-system";

export interface QualifierPillsProps {
  readonly scaleTier: BusinessScaleTier;
  readonly infraTier: InfrastructureTier;
  readonly industrySlug: string;
  readonly complexityMultiplier: number;
  readonly onChangeScale: (tier: BusinessScaleTier) => void;
  readonly onChangeInfra: (tier: InfrastructureTier) => void;
}
```

- **Визуальная анатомия:** Использует словари `BUSINESS_SCALE_COPY` и `INFRASTRUCTURE_COPY` из `src/types/design-system.ts`. Чипсы выбора на подложке `bg-surface-elevated p-1 rounded-(--radius-elevated)`. Иконка `Info` (`16px`) открывает `Popover` (портал с `z-(--z-popover)`, не обрезается внутри `ResponsiveSheet`).
- **Haptic & A11y:** `useHaptic("light")` при переключении уровня.
