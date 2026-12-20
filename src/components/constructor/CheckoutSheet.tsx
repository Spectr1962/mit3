"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  Send,
  AlertCircle,
} from "lucide-react";
import { ResponsiveSheet } from "~/components/ui/ResponsiveSheet";
import { useClientContextStore } from "~/store/useClientContextStore";
import {
  BUSINESS_SCALE_COPY,
  INFRASTRUCTURE_COPY,
} from "~/types/design-system";
import { type CatalogItemMeta } from "~/components/constructor/FloatingSummaryBar";
import { useHaptic } from "~/hooks/useHaptic";

interface CheckoutSheetProps {
  open: boolean;
  onClose: () => void;
  catalogMap: Record<string, CatalogItemMeta>;
  onSuccessSubmit?: (orderId: string) => void;
}

/** Нормализация вставки телефона РФ (8 / +7 / 7 / 9XX...) в +7 (XXX) XXX-XX-XX */
function formatRussianPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";

  let clean = digits;
  if (clean.startsWith("8") || clean.startsWith("7")) {
    clean = clean.slice(1);
  }
  clean = clean.slice(0, 10);

  let result = "+7";
  if (clean.length > 0) result += " (" + clean.slice(0, 3);
  if (clean.length >= 3) result += ")";
  if (clean.length > 3) result += " " + clean.slice(3, 6);
  if (clean.length > 6) result += "-" + clean.slice(6, 8);
  if (clean.length > 8) result += "-" + clean.slice(8, 10);

  return result;
}

export function CheckoutSheet({
  open,
  onClose,
  catalogMap,
  onSuccessSubmit,
}: CheckoutSheetProps) {
  const haptic = useHaptic();
  const estimateItems = useClientContextStore((s) => s.estimateItems);
  const scaleTier = useClientContextStore((s) => s.scaleTier);
  const infraTier = useClientContextStore((s) => s.infraTier);
  const industryUid = useClientContextStore((s) => s.industryUid);
  const getUnitPrice = useClientContextStore((s) => s.getUnitPrice);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [telegramOrEmail, setTelegramOrEmail] = useState("");
  const [showInn, setShowInn] = useState(false);
  const [inn, setInn] = useState("");
  const [consentPd, setConsentPd] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);

  const activeEntries = Object.values(estimateItems);
  let totalAmount = 0;

  const orderItemsPayload = activeEntries.map((entry) => {
    const meta = catalogMap[entry.unitId];
    const isIncluded = entry.status === "included-in-bundle";
    const price =
      isIncluded || !meta
        ? 0
        : getUnitPrice(meta.passThroughCost, meta.aiValueBase);
    if (!isIncluded) totalAmount += price;

    return {
      uid: entry.unitId,
      title: meta?.title ?? entry.unitId,
      status: entry.status,
      price,
    };
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const rawDigits = phone.replace(/\D/g, "");
    if (rawDigits.length < 11) {
      haptic("warning");
      setErrorMsg("Укажите корректный 10-значный номер телефона РФ.");
      return;
    }

    if (!consentPd) {
      haptic("warning");
      setErrorMsg(
        "Необходимо согласие на обработку персональных данных (152-ФЗ).",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      // Сбор UTM-атрибуции из текущего URL для сохранения в заказ
      const params =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search)
          : null;
      const attribution = params
        ? {
            utm_source: params.get("utm_source"),
            utm_medium: params.get("utm_medium"),
            utm_campaign: params.get("utm_campaign"),
            yclid: params.get("yclid"),
          }
        : {};

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim(),
          phone,
          contactChannel: telegramOrEmail.trim() || null,
          inn: showInn && inn.trim() ? inn.trim() : null,
          consentPd,
          consentMarketing,
          profile: { industryUid, scaleTier, infraTier },
          items: orderItemsPayload,
          totalAmount,
          attribution,
        }),
      });

      const result = (await response.json()) as {
        orderId?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          result.error ?? "Не удалось отправить заявку. Попробуйте ещё раз.",
        );
      }

      const createdId =
        result.orderId ?? "MIT3-" + Date.now().toString().slice(-6);
      haptic("success");
      setSubmittedOrderId(createdId);
      onSuccessSubmit?.(createdId);
    } catch (err) {
      haptic("warning");
      setErrorMsg(
        err instanceof Error ? err.message : "Ошибка сети при отправке заявки.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedOrderId(null);
    setErrorMsg(null);
    onClose();
  };

  if (submittedOrderId) {
    return (
      <ResponsiveSheet
        open={open}
        onClose={resetAndClose}
        title="Заявка принята в работу"
        subtitle={"Номер конфигурации: " + submittedOrderId}
        footer={
          <button
            type="button"
            onClick={resetAndClose}
            className="touch-target rounded-control bg-accent-primary text-body text-text-inverse hover:bg-accent-hover w-full py-3 font-semibold"
          >
            Вернуться в каталог
          </button>
        }
      >
        <div className="flex flex-col items-center py-6 text-center">
          <div className="rounded-pill bg-status-success-soft text-status-success flex h-14 w-14 items-center justify-center">
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
          </div>
          <h3 className="text-h2 text-text-primary mt-4 font-semibold">
            Смета зафиксирована
          </h3>
          <p className="text-body text-text-secondary mt-2 max-w-sm">
            Мы зафиксировали состав услуг, ваш масштаб (
            {BUSINESS_SCALE_COPY[scaleTier]?.label ?? scaleTier}) и расчёт на
            сумму{" "}
            <strong className="tabular-price text-text-primary">
              {totalAmount.toLocaleString("ru-RU")} ₽
            </strong>
            . Свяжемся с вами в течение 15 минут в рабочее время.
          </p>
        </div>
      </ResponsiveSheet>
    );
  }

  return (
    <ResponsiveSheet
      open={open}
      onClose={resetAndClose}
      title="Оформление заявки по смете"
      subtitle={
        (BUSINESS_SCALE_COPY[scaleTier]?.label ?? scaleTier) +
        " • " +
        (INFRASTRUCTURE_COPY[infraTier]?.label ?? infraTier)
      }
      footer={
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-caption text-text-secondary">
              Предварительный итог
            </span>
            <span className="tabular-price text-h2 text-text-primary font-bold whitespace-nowrap">
              {totalAmount.toLocaleString("ru-RU")} ₽
            </span>
          </div>

          <button
            type="submit"
            form="mit3-checkout-form"
            disabled={isSubmitting || activeEntries.length === 0}
            className="touch-target rounded-control bg-accent-primary text-body text-text-inverse hover:bg-accent-hover flex w-full items-center justify-center gap-2 px-5 py-3 font-semibold shadow-[var(--shadow-cta-glow)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>
              {isSubmitting ? "Отправляем..." : "Получить КП и дорожную карту"}
            </span>
          </button>

          <p className="text-micro text-text-muted text-center">
            Расчёт носит информационный характер и не является публичной офертой
            (ст. 437 ГК РФ).
          </p>
        </div>
      }
    >
      <form
        id="mit3-checkout-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {errorMsg && (
          <div
            role="alert"
            className="rounded-elevated bg-status-error-soft text-caption text-status-error flex items-start gap-2 p-3"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="checkout-name"
            className="text-caption text-text-primary block font-medium"
          >
            Как к вам обращаться <span className="text-status-error">*</span>
          </label>
          <input
            id="checkout-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Иван Петров"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-control border-border-strong bg-surface-elevated text-body text-text-primary placeholder:text-text-muted focus:border-border-focus mt-1.5 min-h-[2.75rem] w-full border px-3.5 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="checkout-phone"
            className="text-caption text-text-primary block font-medium"
          >
            Телефон для связи <span className="text-status-error">*</span>
          </label>
          <input
            id="checkout-phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="+7 (999) 123-45-67"
            value={phone}
            onChange={(e) => setPhone(formatRussianPhoneInput(e.target.value))}
            className="tabular-price rounded-control border-border-strong bg-surface-elevated text-body text-text-primary placeholder:text-text-muted focus:border-border-focus mt-1.5 min-h-[2.75rem] w-full border px-3.5 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="checkout-tg"
            className="text-caption text-text-primary block font-medium"
          >
            Telegram или Email (для отправки PDF-сметы)
          </label>
          <input
            id="checkout-tg"
            type="text"
            placeholder="@username или name@company.ru"
            value={telegramOrEmail}
            onChange={(e) => setTelegramOrEmail(e.target.value)}
            className="rounded-control border-border-strong bg-surface-elevated text-body text-text-primary placeholder:text-text-muted focus:border-border-focus mt-1.5 min-h-[2.75rem] w-full border px-3.5 focus:outline-none"
          />
        </div>

        {/* Опциональный аккордеон ИНН для юрлиц и ИП */}
        <div className="rounded-elevated border-border-hairline bg-surface-card border p-3">
          <button
            type="button"
            onClick={() => {
              haptic("light");
              setShowInn((v) => !v);
            }}
            className="text-caption text-text-primary flex w-full items-center justify-between text-left font-medium"
          >
            <span className="inline-flex items-center gap-2">
              <Building2 className="text-text-secondary h-4 w-4" />
              <span>Оплата от юрлица или ИП (указать ИНН для счёта)</span>
            </span>
            <ChevronDown
              className={
                "text-text-muted h-4 w-4 transition-transform " +
                (showInn ? "rotate-180" : "")
              }
            />
          </button>

          {showInn && (
            <div className="mt-2.5">
              <input
                type="text"
                inputMode="numeric"
                maxLength={12}
                placeholder="ИНН (10 или 12 цифр)"
                value={inn}
                onChange={(e) => setInn(e.target.value.replace(/\D/g, ""))}
                className="tabular-price rounded-control border-border-strong bg-surface-elevated text-body text-text-primary placeholder:text-text-muted focus:border-border-focus min-h-[2.75rem] w-full border px-3.5 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Раздельные чекбоксы комплаенса 152-ФЗ */}
        <div className="space-y-2.5 pt-1">
          <label className="text-caption text-text-secondary flex min-h-[2.75rem] cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              required
              checked={consentPd}
              onChange={(e) => setConsentPd(e.target.checked)}
              className="rounded-badge border-border-strong accent-accent-primary focus-visible:outline-border-focus mt-0.5 h-4 w-4 shrink-0 focus-visible:outline focus-visible:outline-2"
            />
            <span>
              Согласен на обработку персональных данных в соответствии с{" "}
              <Link
                href="/legal/privacy"
                className="text-accent-primary underline underline-offset-2"
              >
                Политикой конфиденциальности
              </Link>{" "}
              и принимаю{" "}
              <Link
                href="/legal/offer"
                className="text-accent-primary underline underline-offset-2"
              >
                Оферту MIT3
              </Link>
              . <span className="text-status-error">*</span>
            </span>
          </label>

          <label className="text-caption text-text-secondary flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={consentMarketing}
              onChange={(e) => setConsentMarketing(e.target.checked)}
              className="rounded-badge border-border-strong accent-accent-primary mt-0.5 h-4 w-4 shrink-0"
            />
            <span>
              Согласен получать отраслевые кейсы, разборы и обновления
              инструментов MIT3 (необязательно)
            </span>
          </label>
        </div>

        <div className="rounded-elevated bg-surface-elevated text-micro text-text-muted flex items-center gap-2 px-3 py-2">
          <ShieldCheck className="text-status-success h-4 w-4 shrink-0" />
          <span>
            Данные передаются по защищённому протоколу и локализуются на
            серверах в РФ.
          </span>
        </div>
      </form>
    </ResponsiveSheet>
  );
}
