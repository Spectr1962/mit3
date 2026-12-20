"use client";

import { useState } from "react";
import { ChevronUp, Lock, Trash2, CheckCircle2, ArrowRight, Info } from "lucide-react";
import { useClientContextStore } from "~/store/useClientContextStore";
import { BUSINESS_SCALE_COPY, INFRASTRUCTURE_COPY } from "~/types/design-system";
import { ResponsiveSheet } from "~/components/ui/ResponsiveSheet";
import { useHaptic } from "~/hooks/useHaptic";

export interface CatalogItemMeta {
  uid: string;
  title: string;
  passThroughCost: number;
  aiValueBase: number;
  pricingModel: string;
  isBundle?: boolean;
}

interface FloatingSummaryBarProps {
  catalogMap: Record<string, CatalogItemMeta>;
  onProceedToCheckout: () => void;
}

export function FloatingSummaryBar({
  catalogMap,
  onProceedToCheckout,
}: FloatingSummaryBarProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [crmDismissedNotice, setCrmDismissedNotice] = useState(false);
  const haptic = useHaptic();

  const estimateItems = useClientContextStore((s) => s.estimateItems);
  const scaleTier = useClientContextStore((s) => s.scaleTier);
  const infraTier = useClientContextStore((s) => s.infraTier);
  const getUnitPrice = useClientContextStore((s) => s.getUnitPrice);
  const toggleUnit = useClientContextStore((s) => s.toggleUnit);
  const removeBundle = useClientContextStore((s) => s.removeBundle);
  const confirmHasCrm = useClientContextStore((s) => s.confirmHasCrm);

  const activeEntries = Object.values(estimateItems);
  if (activeEntries.length === 0) return null;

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

  const sheetSubtitle =
    "Масштаб: " +
    (BUSINESS_SCALE_COPY[scaleTier]?.label ?? scaleTier) +
    " • " +
    (INFRASTRUCTURE_COPY[infraTier]?.label ?? infraTier);

  return (
    <>
      <div
        data-print-hide="true"
        className="fixed inset-x-4 bottom-[calc(var(--ds-tab-bar-h)+1.25rem+env(safe-area-inset-bottom))] z-floating md:hidden"
      >
        <div className="liquid-glass mx-auto flex h-[var(--ds-summary-bar-h)] max-w-md items-center justify-between gap-3 rounded-pill px-4">
          <button
            type="button"
            onClick={() => {
              haptic("medium");
              setSheetOpen(true);
            }}
            className="flex min-w-0 flex-1 items-center gap-2 text-left"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-micro font-medium text-text-secondary">
                  Смета ({billableCount}) • {(BUSINESS_SCALE_COPY[scaleTier]?.shortBadge ?? scaleTier)}
                </span>
                <ChevronUp className="h-3.5 w-3.5 text-text-muted" />
              </div>
              <p
                aria-live="polite"
                className="tabular-price whitespace-nowrap text-body font-bold text-text-primary"
              >
                {totalAmount.toLocaleString("ru-RU")} ₽
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              haptic("medium");
              setSheetOpen(true);
            }}
            className="touch-target inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-accent-primary px-4 py-2.5 text-caption font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] active:scale-95 transition-transform"
          >
            <span>Открыть</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ResponsiveSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Ваша конфигурация сметы"
        subtitle={sheetSubtitle}
        footer={
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="block text-caption text-text-secondary">Итого по смете</span>
              <span
                aria-live="polite"
                className="tabular-price whitespace-nowrap text-h2 font-bold text-text-primary"
              >
                {totalAmount.toLocaleString("ru-RU")} ₽
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                haptic("success");
                setSheetOpen(false);
                onProceedToCheckout();
              }}
              className="touch-target inline-flex items-center justify-center gap-2 rounded-control bg-accent-primary px-5 py-3 text-body font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] hover:bg-accent-hover"
            >
              <span>Оформить заявку</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        }
      >
        <div className="space-y-3">
          {crmDismissedNotice && (
            <div className="flex items-start gap-2.5 rounded-elevated bg-status-success-soft p-3 text-caption text-status-success">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                Статус обновлён на <strong>«Базовая CRM»</strong>. Обязательный модуль внедрения CRM исключён, смета пересчитана.
              </p>
            </div>
          )}

          {hasAutoCrm && (
            <div className="rounded-elevated border border-status-info/30 bg-status-info-soft p-3.5">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-status-info" />
                <div className="flex-1 text-caption text-text-primary">
                  <p className="font-semibold text-status-info">
                    Автоматически добавлена базовая настройка CRM
                  </p>
                  <p className="mt-1 text-text-secondary">
                    Выбранный пакет требует CRM для приёма лидов, а в профиле указано «CRM не внедрена».
                  </p>
                  <button
                    type="button"
                    onClick={handleConfirmCrm}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-control bg-surface-card px-3 py-1.5 text-caption font-semibold text-accent-primary shadow-xs hover:bg-surface-elevated"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>У меня уже есть CRM</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="divide-y divide-border-hairline rounded-card border border-border-hairline bg-surface-card">
            {detailedLines.map(({ entry, meta, linePrice, isIncluded }) => {
              const title = meta?.title ?? entry.unitId;
              const isLockedCrm = entry.status === "auto-prerequisite";

              return (
                <div
                  key={entry.unitId}
                  className="flex items-center justify-between gap-3 p-3.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-body font-medium text-text-primary">{title}</p>
                    {isIncluded ? (
                      <span className="mt-1 inline-block rounded-badge bg-status-success-soft px-2 py-0.5 text-micro font-medium text-status-success">
                        Включено в пакет ({entry.parentBundleId}) — 0 ₽
                      </span>
                    ) : isLockedCrm ? (
                      <span className="mt-1 inline-block rounded-badge bg-status-info-soft px-2 py-0.5 text-micro font-medium text-status-info">
                        Обязательный фундамент
                      </span>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="tabular-price whitespace-nowrap text-caption font-semibold text-text-primary">
                      {isIncluded ? "0 ₽" : linePrice.toLocaleString("ru-RU") + " ₽"}
                    </span>

                    {isLockedCrm ? (
                      <span
                        title="Нажмите «У меня уже есть CRM» выше, чтобы убрать"
                        className="flex h-9 w-9 items-center justify-center rounded-control bg-surface-elevated text-text-muted"
                      >
                        <Lock className="h-4 w-4" />
                      </span>
                    ) : !isIncluded ? (
                      <button
                        type="button"
                        aria-label={"Удалить " + title}
                        onClick={() => {
                          haptic("light");
                          if (meta?.isBundle) {
                            removeBundle(entry.unitId);
                          } else {
                            toggleUnit(entry.unitId);
                          }
                        }}
                        className="touch-target flex h-9 w-9 items-center justify-center rounded-control bg-surface-elevated text-text-secondary hover:text-status-error"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ResponsiveSheet>
    </>
  );
}
