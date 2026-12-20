"use client";

import { useState } from "react";
import { Lock, Trash2, CheckCircle2, ArrowRight, Printer, Info, Layers } from "lucide-react";
import { useClientContextStore } from "~/store/useClientContextStore";
import {
  BUSINESS_SCALE_COPY,
  INFRASTRUCTURE_COPY,
  type BusinessScaleTier,
} from "~/types/design-system";
import { type CatalogItemMeta } from "~/components/constructor/FloatingSummaryBar";
import { useHaptic } from "~/hooks/useHaptic";

const SCALE_TIERS: BusinessScaleTier[] = [
  "T1_Solo",
  "T2_Small",
  "T3_Medium",
  "T4_Enterprise",
];

interface DesktopStickyEstimateProps {
  catalogMap: Record<string, CatalogItemMeta>;
  onProceedToCheckout: () => void;
}

export function DesktopStickyEstimate({
  catalogMap,
  onProceedToCheckout,
}: DesktopStickyEstimateProps) {
  const [crmDismissedNotice, setCrmDismissedNotice] = useState(false);
  const haptic = useHaptic();

  const estimateItems = useClientContextStore((s) => s.estimateItems);
  const scaleTier = useClientContextStore((s) => s.scaleTier);
  const infraTier = useClientContextStore((s) => s.infraTier);
  const setProfile = useClientContextStore((s) => s.setProfile);
  const getUnitPrice = useClientContextStore((s) => s.getUnitPrice);
  const toggleUnit = useClientContextStore((s) => s.toggleUnit);
  const removeBundle = useClientContextStore((s) => s.removeBundle);
  const confirmHasCrm = useClientContextStore((s) => s.confirmHasCrm);

  const activeEntries = Object.values(estimateItems);

  let totalAmount = 0;
  let billableCount = 0;

  const detailedLines = activeEntries.map((entry) => {
    const meta = catalogMap[entry.unitId];
    const isIncluded = entry.status === "included-in-bundle";
    const linePrice =
      isIncluded || !meta ? 0 : getUnitPrice(meta.passThroughCost, meta.aiValueBase);

    if (!isIncluded) {
      totalAmount += linePrice;
      billableCount += 1;
    }

    return { entry, meta, linePrice, isIncluded };
  });

  const hasAutoCrm = estimateItems.itm_00007?.status === "auto-prerequisite";

  const handleConfirmCrm = () => {
    haptic("success");
    confirmHasCrm();
    setCrmDismissedNotice(true);
    setTimeout(() => setCrmDismissedNotice(false), 4500);
  };

  return (
    <aside
      aria-label="Интерактивная смета проекта"
      className="sticky top-[calc(var(--ds-top-bar-h)+1.25rem)] z-sticky hidden flex-col rounded-card border border-border-hairline bg-surface-card p-5 shadow-[var(--shadow-card-light)] md:flex"
    >
      {/* Шапка панели с кнопкой печати КП */}
      <div className="flex items-start justify-between gap-2 border-b border-border-hairline pb-3.5">
        <div>
          <h2 className="text-h2 font-semibold text-text-primary">Смета проекта</h2>
          <p className="mt-0.5 text-caption text-text-secondary">
            {(INFRASTRUCTURE_COPY[infraTier]?.label ?? infraTier)}
          </p>
        </div>

        {activeEntries.length > 0 && (
          <button
            type="button"
            data-print-hide="true"
            title="Распечатать или сохранить КП в PDF"
            onClick={() => {
              haptic("light");
              window.print();
            }}
            className="inline-flex items-center gap-1.5 rounded-control bg-surface-elevated px-2.5 py-1.5 text-caption font-medium text-text-secondary hover:text-text-primary"
          >
            <Printer className="h-4 w-4" strokeWidth={1.75} />
            <span>PDF КП</span>
          </button>
        )}
      </div>

      {/* Сегментированный переключатель масштаба бизнеса T1–T4 */}
      <div data-print-hide="true" className="mt-3.5">
        <div className="flex items-center justify-between text-caption">
          <span className="font-medium text-text-secondary">Масштаб бизнеса</span>
          <span className="text-micro text-text-muted">
            {(BUSINESS_SCALE_COPY[scaleTier]?.label ?? scaleTier)}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Выбор масштаба бизнеса"
          className="mt-1.5 grid grid-cols-4 gap-1 rounded-elevated bg-surface-elevated p-1"
        >
          {SCALE_TIERS.map((tier) => {
            const isSelected = scaleTier === tier;
            return (
              <button
                key={tier}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  haptic("light");
                  setProfile({ scaleTier: tier });
                }}
                className={`rounded-control py-1.5 text-micro font-medium transition-colors ${
                  isSelected
                    ? "bg-surface-card text-accent-primary shadow-xs font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {(BUSINESS_SCALE_COPY[tier]?.shortBadge ?? tier)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Уведомления и список позиций */}
      <div className="mt-4 flex-1 space-y-3">
        {crmDismissedNotice && (
          <div
            data-print-hide="true"
            className="flex items-start gap-2 rounded-elevated bg-status-success-soft p-3 text-caption text-status-success"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Статус обновлён на <strong>«Базовая CRM»</strong>. Модуль внедрения CRM исключён.
            </p>
          </div>
        )}

        {hasAutoCrm && (
          <div
            data-print-hide="true"
            className="rounded-elevated border border-status-info/30 bg-status-info-soft p-3"
          >
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-status-info" />
              <div className="flex-1 text-caption">
                <p className="font-semibold text-status-info">
                  Добавлена базовая настройка CRM
                </p>
                <p className="mt-0.5 text-text-secondary">
                  Пакет требует CRM, а в профиле указано «CRM не внедрена».
                </p>
                <button
                  type="button"
                  onClick={handleConfirmCrm}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-control bg-surface-card px-2.5 py-1 text-caption font-semibold text-accent-primary shadow-xs hover:bg-surface-elevated"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>У меня уже есть CRM</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeEntries.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-elevated border border-dashed border-border-hairline px-4 py-8 text-center">
            <Layers className="h-7 w-7 text-text-muted" strokeWidth={1.75} />
            <p className="mt-2 text-caption font-medium text-text-primary">
              Смета пока пуста
            </p>
            <p className="mt-1 text-micro text-text-secondary">
              Выберите готовое решение или добавьте услуги из каталога слева для расчёта стоимости.
            </p>
          </div>
        ) : (
          <div className="max-h-[42dvh] divide-y divide-border-hairline overflow-y-auto overscroll-y-contain rounded-elevated border border-border-hairline">
            {detailedLines.map(({ entry, meta, linePrice, isIncluded }) => {
              const title = meta?.title ?? entry.unitId;
              const isLockedCrm = entry.status === "auto-prerequisite";

              return (
                <div
                  key={entry.unitId}
                  className="print-keep-together flex items-center justify-between gap-2.5 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-caption font-medium text-text-primary">{title}</p>
                    {isIncluded ? (
                      <span className="mt-1 inline-block rounded-badge bg-status-success-soft px-1.5 py-0.5 text-micro font-medium text-status-success">
                        В пакете ({entry.parentBundleId}) — 0 ₽
                      </span>
                    ) : isLockedCrm ? (
                      <span className="mt-1 inline-block rounded-badge bg-status-info-soft px-1.5 py-0.5 text-micro font-medium text-status-info">
                        Обязательный фундамент
                      </span>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="tabular-price whitespace-nowrap text-caption font-semibold text-text-primary">
                      {isIncluded ? "0 ₽" : linePrice.toLocaleString("ru-RU") + " ₽"}
                    </span>

                    {isLockedCrm ? (
                      <span
                        data-print-hide="true"
                        title="Нажмите «У меня уже есть CRM» выше, чтобы убрать"
                        className="flex h-8 w-8 items-center justify-center rounded-control bg-surface-elevated text-text-muted"
                      >
                        <Lock className="h-3.5 w-3.5" />
                      </span>
                    ) : !isIncluded ? (
                      <button
                        type="button"
                        data-print-hide="true"
                        aria-label={"Удалить " + title}
                        onClick={() => {
                          haptic("light");
                          if (meta?.isBundle) {
                            removeBundle(entry.unitId);
                          } else {
                            toggleUnit(entry.unitId);
                          }
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-control bg-surface-elevated text-text-secondary hover:text-status-error"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Итоговый блок и CTA */}
      {activeEntries.length > 0 && (
        <div className="mt-4 border-t border-border-hairline pt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-caption text-text-secondary">
              Итого ({billableCount} поз.)
            </span>
            <span
              aria-live="polite"
              className="tabular-price whitespace-nowrap text-h2 font-bold text-text-primary"
            >
              {totalAmount.toLocaleString("ru-RU")} ₽
            </span>
          </div>

          <button
            type="button"
            data-print-hide="true"
            onClick={() => {
              haptic("success");
              onProceedToCheckout();
            }}
            className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-control bg-accent-primary px-4 py-3 text-body font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] hover:bg-accent-hover transition-colors"
          >
            <span>Оформить заявку</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </aside>
  );
}
