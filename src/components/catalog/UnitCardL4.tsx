"use client";

import { Lock, Check, Plus, Info } from "lucide-react";
import { useClientContextStore } from "~/store/useClientContextStore";
import { useHaptic } from "~/hooks/useHaptic";

interface UnitCardProps {
  uid: string;
  l3Title: string;
  title: string;
  passThroughCost: number;
  aiValueBase: number;
  pricingModel: string;
  onOpenDetails: (uid: string) => void;
}

export function UnitCardL4({
  uid,
  l3Title,
  title,
  passThroughCost,
  aiValueBase,
  pricingModel,
  onOpenDetails,
}: UnitCardProps) {
  const haptic = useHaptic();
  const lineItem = useClientContextStore((s) => s.estimateItems[uid]);
  const toggleUnit = useClientContextStore((s) => s.toggleUnit);
  const price = useClientContextStore((s) => s.getUnitPrice(passThroughCost, aiValueBase));

  const status = lineItem?.status ?? "available";
  const isLocked = status === "included-in-bundle" || status === "auto-prerequisite";

  return (
    <div className="virtual-unit-card flex items-center justify-between gap-3 rounded-card border border-border-hairline bg-surface-card p-3 shadow-[var(--shadow-card-light)]">
      <div className="min-w-0 flex-1">
        <p className="truncate text-caption text-text-muted">{l3Title}</p>
        <h3 className="mt-0.5 line-clamp-2 text-body font-medium text-text-primary">
          {title}
        </h3>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="tabular-price whitespace-nowrap text-caption font-semibold text-text-primary">
            от {price.toLocaleString("ru-RU")} ₽{pricingModel === "подписка" ? "/мес." : ""}
          </span>
          {isLocked && lineItem?.lockedReason && (
            <span className="truncate rounded-badge bg-status-info-soft px-1.5 py-0.5 text-micro font-medium text-status-info">
              {lineItem.lockedReason}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          aria-label="Подробнее об услуге"
          onClick={() => {
            haptic("light");
            onOpenDetails(uid);
          }}
          className="touch-target flex h-10 w-10 items-center justify-center rounded-control bg-surface-elevated text-text-secondary hover:text-text-primary"
        >
          <Info className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          aria-disabled={isLocked}
          aria-label={isLocked ? lineItem?.lockedReason : "Добавить в смету"}
          onClick={() => {
            if (isLocked) {
              haptic("warning");
              return;
            }
            haptic("medium");
            toggleUnit(uid);
          }}
          className={`touch-target flex h-10 w-10 items-center justify-center rounded-control transition-colors ${
            isLocked
              ? "cursor-not-allowed bg-surface-elevated text-text-muted"
              : status === "selected"
                ? "bg-accent-primary text-text-inverse"
                : "bg-surface-elevated text-text-primary hover:bg-accent-soft hover:text-accent-primary"
          }`}
        >
          {isLocked ? (
            <Lock className="h-5 w-5" strokeWidth={1.75} />
          ) : status === "selected" ? (
            <Check className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Plus className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>
    </div>
  );
}
