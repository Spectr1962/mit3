# ДОКУМЕНТ 1. РЕЕСТР ПЕРЕИСПОЛЬЗУЕМЫХ UI-КОМПОНЕНТОВ (UI KIT & COMPONENT API) — mit3.ru

**Стандарт:** Design System v4.3 (Палитра Ультрамарин) (Apple HIG iOS 26 / macOS Tahoe 26)
**Стек:** Next.js 15.5, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, Lucide Icons (strokeWidth=1.75), Zustand.

---

## БЛОК 1. НАВИГАЦИОННЫЙ КАРКАС (LIQUID GLASS LAYER)

### 1.1. AppShell
- **Назначение:** Сквозной каркас приложения для Контуров А (витрина), Б (кабинет клиента) и В (пульт владельца) с жёстким резервированием высоты панелей (CLS = 0) и управлением режимом плотности (DensityMode).
- **TypeScript API:**

```ts
import type { ReactNode } from "react";
import type { DensityMode } from "@/types/design-system";

export type AppContour = "public-storefront" | "client-workspace" | "owner-cp";

export interface AppShellProps {
  readonly contour: AppContour;
  readonly density?: DensityMode;
  readonly children: ReactNode;
  readonly rightPanel?: ReactNode;
  readonly hasActiveEstimate?: boolean;
}
```

- **Визуальная анатомия и токены:**
  - Холст: `bg-surface-base text-text-primary min-h-dvh`. Атрибут `data-density={density}` на `<main>`.
  - Нижний отступ контента на мобильных: `pb-[calc(var(--ds-tab-bar-h)+var(--ds-summary-bar-h)+1.5rem+env(safe-area-inset-bottom))]` при `hasActiveEstimate === true`.
  - Контейнер десктопа: `max-w-[1440px] mx-auto px-4 md:px-6 xl:px-8`.
- **Поведение на 5 классах экранов (строго CSS-брейкпоинты):**
  - `360–430px` (Portrait): Верхний `ScrollEdgeHeader` (`md:hidden`) + нижний `FloatingPillTabBar` (`md:hidden`).
  - `568–932px` (Landscape, `max-h-[450px]`): Ужатая капсула навигации `h-10`.
  - `600–767px` (Foldables): Центрированная капсула Tab Bar `max-w-lg mx-auto`.
  - `768–1024px` (iPadOS): Скрытие нижнего Tab Bar (`md:hidden`), показ левого `NavigationRail` (`hidden md:flex lg:hidden`) + двухколоночный `Master-Detail` (`60% / 40%`).
  - `1280–1920px+` (macOS Tahoe): Верхний `ScrollEdgeHeader` (`hidden lg:flex`) с `CommandPalette` (`Cmd+K`) и 3-зонная сетка.
- **Haptic & A11y:** Ссылка быстрого перехода `<a href="#main-content" className="sr-only focus:not-sr-only">` первой в DOM.

### 1.2. FloatingPillTabBar + SearchIsland
- **Назначение:** Плавающая капсульная навигация iOS 26 с отделённым круглым островом поиска для смартфонов.
- **TypeScript API:**

```ts
export interface NavTabItem {
  readonly id: "showcase" | "solutions" | "constructor" | "media" | "cabinet";
  readonly label: string;
  readonly href: string;
  readonly iconName: "Sparkles" | "Layers" | "SlidersHorizontal" | "BookOpen" | "User";
  readonly badgeCount?: number;
}

export interface FloatingPillTabBarProps {
  readonly items: readonly NavTabItem[];
  readonly activeTabId: NavTabItem["id"];
  readonly isCollapsedOnScroll: boolean;
  readonly isKeyboardOpen: boolean;
  readonly onOpenSearch: () => void;
}
```

- **Визуальная анатомия и токены:**
  - Слой: `fixed bottom-[calc(0.5rem+env(safe-area-inset-bottom))] inset-x-4 z-(--z-navigation) flex items-center gap-2.5 md:hidden`.
  - Обе капсулы используют `@utility liquid-glass` (`rounded-full`).
  - Левая капсула (вкладки): `flex-1 min-h-(--ds-tab-bar-h) px-2 flex items-center justify-around`. Активный пилл внутри: `bg-surface-elevated text-accent-primary rounded-full` (строго без повторного `backdrop-filter` — правило `No Glass-on-Glass`). Текст вкладок: `text-[0.6875rem] tracking-[-0.01em] truncate`.
  - Правый остров поиска (`SearchIsland`): круглая кнопка `size-(--ds-tab-bar-h) shrink-0 rounded-full liquid-glass flex items-center justify-center touch-target` с иконкой `Search` (`20px`).
- **Поведение на экранах:** При скролле вниз левая капсула сжимается до компактной пилюли с активной вкладкой; при открытии виртуальной клавиатуры скрывается через `translate-y-24 opacity-0 pointer-events-none`.
- **Haptic & A11y:** `useHaptic("light")` при переключении вкладки; `<nav aria-label="Основная навигация">`, активная ссылка помечена `aria-current="page"`.

### 1.3. NavigationRail, ScrollEdgeHeader и CommandPalette
- **Назначение:** Адаптивная навигация для iPadOS 26 (`NavigationRail`) и macOS Tahoe 26 (`ScrollEdgeHeader` + `Cmd+K`).
- **TypeScript API:**

```ts
export interface CommandPaletteItem {
  readonly id: string;
  readonly group: "services" | "bundles" | "industries" | "actions";
  readonly title: string;
  readonly subtitle?: string;
  readonly priceLabel?: string;
  readonly href?: string;
  readonly onSelect?: () => void;
}

export interface DesktopNavigationProps {
  readonly items: readonly NavTabItem[];
  readonly activePath: string;
  readonly commandItems: readonly CommandPaletteItem[];
  readonly estimateTotalRub: number;
  readonly estimateCount: number;
}
```

- **Визуальная анатомия и токены:**
  - `NavigationRail` (`hidden md:flex lg:hidden`): `fixed left-3 inset-y-3 w-[4.5rem] xl:w-[13.75rem] rounded-(--radius-sheet) liquid-glass z-(--z-navigation) p-3 flex-col justify-between`.
  - `ScrollEdgeHeader` (`sticky top-0 z-(--z-navigation) h-(--ds-top-bar-h) liquid-glass border-b border-border-hairline`): логотип `mit3`, капсульный переключатель разделов (`bg-surface-elevated/70 p-1 rounded-full`), триггер `Spotlight` (`Cmd+K`) и `ThemeSwitcher`.
  - `CommandPalette`: рендерится поверх `z-(--z-command)` с подложкой `bg-surface-overlay rounded-(--radius-sheet) border border-border-hairline max-w-xl w-full`.
- **Haptic & A11y:** Перехват `Meta+K` / `Ctrl+K`, ловушка фокуса (`Focus Trap`), навигация стрелками и `Enter`.

### 1.4. ThemeSwitcher
- **Назначение:** Переключение тем `light`, `dark`, `oled`, `system` с синхронным обновлением `document.documentElement.dataset.theme` и `localStorage` без FOUC.
- **TypeScript API:**

```ts
import type { ThemePreference } from "@/types/design-system";

export interface ThemeSwitcherProps {
  readonly value: ThemePreference;
  readonly onChange: (next: ThemePreference) => void;
  readonly compact?: boolean;
}
```

- **Визуальная анатомия:** Сегментированный переключатель `bg-surface-elevated p-1 rounded-full border border-border-hairline`. Активный сегмент: `bg-surface-card text-text-primary shadow-card-light rounded-full min-h-[2.25rem] px-3 touch-target`. Иконки (`16px`): `Sun`, `Moon`, `Contrast`, `Laptop`.
- **Haptic & A11y:** `useHaptic("light")`, `role="radiogroup"`, кнопки с `role="radio"` и `aria-checked`.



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



---

## БЛОК 3. КОНВЕРСИЯ, БИЛЛИНГ И RAG

### 3.1. LeadCheckoutSheet
- **Назначение:** Модальная форма отправки сметы / создания проекта с соблюдением 152-ФЗ (раздельные согласия), нормализацией телефона РФ и адаптацией под виртуальную клавиатуру iOS Safari.
- **TypeScript API:**

```ts
export interface LeadCheckoutFormValues {
  readonly clientName: string;
  readonly phoneRaw: string;
  readonly inn?: string;
  readonly consentPersonalData: boolean;
  readonly consentMarketing: boolean;
}

export interface LeadCheckoutSheetProps {
  readonly isOpen: boolean;
  readonly totalRub: number;
  readonly isSubmitting: boolean;
  readonly onClose: () => void;
  readonly onSubmit: (values: LeadCheckoutFormValues) => Promise<void>;
}
```

- **Визуальная анатомия и токены:**
  - Контейнер: `bg-surface-overlay rounded-t-(--radius-sheet) md:rounded-(--radius-sheet) z-(--z-sheet-content) p-5`.
  - Инпут телефона: `inputmode="tel"`, шрифт строго `text-base` (`16px` — защита от автозума iOS Safari), граница `border-border-strong` (контраст >= 3:1), нормализация вставки `8` / `+7`.
  - Аккордеон «Реквизиты юрлица / ИП (ИНН)» закрыт по умолчанию.
  - Раздельные чекбоксы 152-ФЗ: первый (обязательный) блокирует кнопку отправки при `false`; второй (рассылка) снят по умолчанию. Trust Footer с дисклеймером по ст. 437 ГК РФ.
- **Haptic & A11y:** `useHaptic("success")` при отправке, `useHaptic("warning")` при ошибке; `Focus Trap`.

### 3.2. InvoiceAndPaymentSimulatorCard
- **Назначение:** UI выставления счёта из сметы (`workspace.createProjectAndInvoice`), отображения налогового статуса (НПД 4%/6% или ИП) и кнопка симуляции оплаты для запуска ACID-провижининга этапов SLA в кабинете клиента.
- **TypeScript API:**

```ts
export type InvoiceStatus = "DRAFT" | "ISSUED" | "PAID" | "CANCELLED";
export type BillingTaxMode = "NPD_4" | "NPD_6" | "IP_USN_UPD";

export interface InvoiceAndPaymentSimulatorCardProps {
  readonly invoiceId?: string;
  readonly invoiceNumber?: string;
  readonly amountRub: number;
  readonly status: InvoiceStatus;
  readonly taxMode: BillingTaxMode;
  readonly isSimulatorEnabled: boolean;
  readonly isProcessing: boolean;
  readonly onIssueInvoice: () => Promise<void>;
  readonly onSimulatePaymentWebhook: (invoiceId: string) => Promise<void>;
  readonly onDownloadActOrReceipt?: (invoiceId: string) => void;
}
```

- **Визуальная анатомия:**
  - Непрозрачная карточка `bg-surface-card border border-border-hairline rounded-(--radius-card) p-5`.
  - Бейджи статуса: `bg-status-info-soft text-status-info` (`ISSUED`), `bg-status-success-soft text-status-success` (`PAID`). Плашка режима: «Самозанятый (НПД 4%)» / «Юрлицо (НПД 6%)» / «ИП + УПД».
  - Кнопка симулятора оплаты (`isSimulatorEnabled === true && status === "ISSUED"`): `bg-surface-elevated border border-dashed border-accent-primary text-accent-primary rounded-(--radius-control) min-h-(--ds-control-min-h) w-full`.
- **Haptic & A11y:** `useHaptic("success")` после срабатывания вебхука оплаты.

### 3.3. RagKnowledgeUploader
- **Назначение:** Компонент загрузки PDF-прайсов и регламентов клиента в векторную базу знаний pgvector (HNSW-индекс) с отображением статуса парсинга чанков и лимитов хранилища.
- **TypeScript API:**

```ts
export interface RagDocumentItem {
  readonly id: string;
  readonly fileName: string;
  readonly fileSizeBytes: number;
  readonly chunksCount: number;
  readonly status: "UPLOADING" | "PARSING_CHUNKS" | "INDEXED" | "FAILED";
  readonly errorMessage?: string;
  readonly uploadedAtIso: string;
}

export interface RagKnowledgeUploaderProps {
  readonly documents: readonly RagDocumentItem;
  readonly maxDocuments: number;
  readonly maxFileSizeMb: number;
  readonly isUploading: boolean;
  readonly onUploadFiles: (files: File[]) => Promise<void>;
  readonly onDeleteDocument: (docId: string) => Promise<void>;
}
```

- **Визуальная анатомия:**
  - Dropzone: `bg-surface-elevated/60 border-2 border-dashed border-border-strong hover:border-accent-primary rounded-(--radius-card) p-6 text-center transition-colors touch-target`.
  - Список документов: непрозрачные строки `bg-surface-card border border-border-hairline rounded-(--radius-elevated) p-3 flex items-center justify-between gap-3`. Счётчик чанков в `tabular-price` (`142 чанка`), статус `INDEXED` — зелёный бейдж `bg-status-success-soft text-status-success`.
- **Haptic & A11y:** `useHaptic("medium")` при старте загрузки; `<input type="file" accept="application/pdf" />` связан с `<label>`.

### 3.4. AiDemoSandbox
- **Назначение:** Интерактивный AI-демостенд (`/api/demo-hook`) с отображением квоты (`X из 5 запусков в час`), потоковым выводом, отменой генерации (`cancelled`) и бесшовным переводом в заявку при исчерпании лимита.
- **TypeScript API:**

```ts
import type { AiDemoState } from "@/types/design-system";

export interface AiDemoSandboxProps {
  readonly nicheTitle: string;
  readonly promptPresets: readonly string;
  readonly state: AiDemoState;
  readonly onRunPrompt: (prompt: string) => void;
  readonly onCancelStream: () => void;
  readonly onConvertQuotaLimitToLead: () => void;
}
```

- **Визуальная анатомия и токены:**
  - Контейнер: `bg-surface-card border border-border-hairline rounded-(--radius-card) p-4 md:p-5 space-y-4`.
  - Верхняя панель: дисклеймер «Демо-режим AI-агента на синтетических данных» + счётчик квоты (`tabular-price text-caption text-text-secondary`).
  - Состояния `AiDemoState`: `streaming` (`bg-surface-elevated rounded-(--radius-elevated) p-3.5 text-body` + кнопка «Остановить»), `cancelled` (`bg-status-warning-soft text-status-warning text-caption`), `quota-exceeded` (карточка конверсии с CTA `bg-accent-primary text-text-inverse`).
- **Haptic & A11y:** `useHaptic("medium")` при запуске; `useHaptic("warning")` при исчерпании квоты; `aria-live="polite"`.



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
