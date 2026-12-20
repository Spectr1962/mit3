"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { WifiOff, Wifi, CheckCircle2, AlertTriangle, Info, X, Undo2 } from "lucide-react";
import { useHaptic } from "~/hooks/useHaptic";

export type ToastVariant = "neutral" | "info" | "success" | "warning" | "error";

export interface ToastMessage {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  durationMs?: number;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastContextValue {
  pushToast: (msg: Omit<ToastMessage, "id">) => string;
  dismissToast: (id?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast должен вызываться внутри <ToastProvider>");
  }
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const haptic = useHaptic();
  const [queue, setQueue] = useState<ToastMessage[]>([]);
  const [isOffline, setIsOffline] = useState(false);
  const [showBackOnline, setShowBackOnline] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Отслеживание состояния сети (Приоритет 1: Offline / очередь Outbox)
  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOffline(!navigator.onLine);

    const handleOffline = () => {
      setIsOffline(true);
      setShowBackOnline(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setShowBackOnline(true);
      haptic("success");
      setTimeout(() => setShowBackOnline(false), 3500);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [haptic]);

  const dismissToast = useCallback((id?: string) => {
    setQueue((prev) => {
      if (prev.length === 0) return prev;
      if (!id) return prev.slice(1);
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const pushToast = useCallback((msg: Omit<ToastMessage, "id">) => {
    const id = "toast-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    setQueue((prev) => [...prev, { ...msg, id }]);
    return id;
  }, []);

  // В матрице уведомлений v4.2 отображается строго 1 активный Toast одновременно
  const activeToast = queue[0] ?? null;

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (!activeToast) return;

    const timeout = activeToast.durationMs ?? (activeToast.onAction ? 5000 : 3500);
    timerRef.current = setTimeout(() => {
      dismissToast(activeToast.id);
    }, timeout);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeToast, dismissToast]);

  return (
    <ToastContext.Provider value={{ pushToast, dismissToast }}>
      {/* Приоритет 1: Верхний системный баннер потери сети (Offline / Outbox) */}
      {isOffline && (
        <div
          role="status"
          aria-live="assertive"
          className="sticky top-0 z-toast flex items-center justify-center gap-2 bg-status-warning px-4 py-2 text-caption font-medium text-text-inverse"
        >
          <WifiOff className="h-4 w-4 shrink-0" />
          <span>Нет подключения к сети. Изменения сметы сохраняются локально (Outbox).</span>
        </div>
      )}

      {showBackOnline && !isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="sticky top-0 z-toast flex items-center justify-center gap-2 bg-status-success px-4 py-2 text-caption font-medium text-text-inverse"
        >
          <Wifi className="h-4 w-4 shrink-0" />
          <span>Соединение восстановлено. Очередь данных синхронизирована.</span>
        </div>
      )}

      {children}

      {/* Приоритет 3: Контейнер уведомлений над клавиатурой iOS (.ds-toast-viewport) */}
      <div className="ds-toast-viewport" aria-live="polite">
        {activeToast && (
          <div
            role="status"
            className="pointer-events-auto flex items-start justify-between gap-3 rounded-card border border-border-hairline bg-surface-overlay p-3.5 shadow-xl"
          >
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              {activeToast.variant === "success" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-status-success" />
              ) : activeToast.variant === "warning" || activeToast.variant === "error" ? (
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-status-warning" />
              ) : (
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
              )}

              <div className="min-w-0 flex-1">
                <p className="text-caption font-semibold text-text-primary">
                  {activeToast.title}
                </p>
                {activeToast.description && (
                  <p className="mt-0.5 text-micro text-text-secondary">
                    {activeToast.description}
                  </p>
                )}

                {activeToast.onAction && (
                  <button
                    type="button"
                    onClick={() => {
                      haptic("medium");
                      activeToast.onAction?.();
                      dismissToast(activeToast.id);
                    }}
                    className="mt-2 inline-flex items-center gap-1 rounded-control bg-accent-soft px-2.5 py-1 text-micro font-semibold text-accent-primary hover:opacity-85"
                  >
                    <Undo2 className="h-3.5 w-3.5" />
                    <span>{activeToast.actionLabel ?? "Отменить (5 сек)"}</span>
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              aria-label="Закрыть уведомление"
              onClick={() => dismissToast(activeToast.id)}
              className="rounded-pill p-1 text-text-muted hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
