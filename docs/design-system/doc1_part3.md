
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
