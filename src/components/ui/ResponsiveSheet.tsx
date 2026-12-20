"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useHaptic } from "~/hooks/useHaptic";

interface ResponsiveSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function ResponsiveSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: ResponsiveSheetProps) {
  const haptic = useHaptic();
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        haptic("light");
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    sheetRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, haptic]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-sheet-backdrop flex items-end justify-center md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="responsive-sheet-title"
    >
      <div
        onClick={() => {
          haptic("light");
          onClose();
        }}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
      />

      <div
        ref={sheetRef}
        tabIndex={-1}
        style={{
          maxHeight: "calc(92dvh - var(--ds-vv-offset-bottom, 0px))",
        }}
        className="relative z-sheet-content flex w-full flex-col rounded-t-sheet border border-border-hairline bg-surface-overlay text-text-primary shadow-2xl outline-none md:max-w-[540px] md:rounded-sheet"
      >
        <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
          <div className="h-1 w-9 rounded-pill bg-border-strong/50" />
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-border-hairline px-5 py-3.5">
          <div className="min-w-0 flex-1">
            <h2 id="responsive-sheet-title" className="text-h2 font-semibold text-text-primary">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-caption text-text-secondary">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            aria-label="Закрыть окно"
            onClick={() => {
              haptic("light");
              onClose();
            }}
            className="touch-target flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-surface-elevated text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-y-contain px-5 py-4">
          {children}
        </div>

        {footer && (
          <div className="border-t border-border-hairline bg-surface-overlay px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] md:rounded-b-sheet md:pb-4">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
