"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "~/trpc/react";
import { useConstructorStore } from "~/stores/constructor-store";
import type { InfraTierKey, ScaleTierKey } from "~/server/domain/pricing";

const SCALE_OPTIONS: Array<{ key: ScaleTierKey; label: string; hint: string }> =
  [
    { key: "T1_MICRO", label: "Старт / Соло", hint: "1–5 чел · ×1.0" },
    { key: "T2_SMALL", label: "Малый бизнес", hint: "6–25 чел · ×1.3" },
    { key: "T3_MEDIUM", label: "Средний бизнес", hint: "26–100 чел · ×1.7" },
    {
      key: "T4_ENTERPRISE",
      label: "Крупный бизнес / Сеть",
      hint: "100+ чел · ×2.2",
    },
  ];

const INFRA_OPTIONS: Array<{ key: InfraTierKey; label: string; hint: string }> =
  [
    { key: "I0_NONE", label: "CRM не внедрена", hint: "С нуля · ×1.0" },
    {
      key: "I1_BASIC",
      label: "Базовая CRM",
      hint: "Битрикс24 / amoCRM · ×1.15",
    },
    {
      key: "I2_CUSTOM",
      label: "CRM + Интеграции",
      hint: "1С / МИС / API · ×1.35",
    },
    {
      key: "I3_HIGHLOAD",
      label: "Высокая нагрузка",
      hint: "Корпоративный контур · ×1.6",
    },
  ];

export default function ConstructorPage() {
  const catalogQuery = api.public.getCatalog.useQuery();
  const store = useConstructorStore();
  const [leadSent, setLeadSent] = useState(false);
  const [contactName, setContactName] = useState("");
  const [phoneOrTelegram, setPhoneOrTelegram] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  useEffect(() => {
    if (!catalogQuery.data) return;
    store.hydrateCatalog({
      services: catalogQuery.data.services.map((s) => ({
        uid: s.uid,
        title: s.title,
        basePriceRub: s.basePriceRub,
        slaDays: s.slaDays,
        isActive: s.status === "ACTIVE",
      })),
      bundles: catalogQuery.data.bundles.map((b) => ({
        uid: b.uid,
        title: b.title,
        basePriceRub: b.basePriceRub,
        slaDays: b.slaDays,
        isOneTimeAudit: b.isOneTimeAudit,
        isActive: b.status === "ACTIVE",
        serviceUids: b.serviceUids,
      })),
      multipliers: catalogQuery.data.multipliers,
    });
  }, [catalogQuery.data, store]);
  const captureLead = api.public.captureLeadFromTool.useMutation({
    onSuccess: () => setLeadSent(true),
  });

  const calc = store.getCalculation();
  const selectedBundleObj = catalogQuery.data?.bundles.find(
    (b) => b.uid === store.selectedBundleUid,
  );
  const includedServiceSet = new Set(selectedBundleObj?.serviceUids ?? []);
  const recommendation = calc.recommendedBundleSwitch;
  const bundleRecommendation =
    !store.selectedBundleUid &&
    calc.snapshot.extraServices.length > 0 &&
    recommendation !== null &&
    recommendation.coverageRatio >= 0.7 &&
    recommendation.savingsRub > 0
      ? recommendation
      : null;

  const handleBookEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !phoneOrTelegram.trim() || !acceptedPrivacy)
      return;
    const summaryText = `Смета из Конструктора: ${calc.snapshot.finalTotalRub.toLocaleString("ru-RU")} руб., срок ${calc.snapshot.estimatedSlaDays} дн. (${store.scaleTier} / ${store.infraTier})`;
    captureLead.mutate({
      contactName: contactName.trim(),
      phoneOrTelegram: phoneOrTelegram.trim(),
      businessGoal: summaryText,
      acceptedPrivacyPolicy: true,
    });
  };

  return (
    <main
      data-density="storefront"
      className="bg-surface-base text-text-primary min-h-screen px-4 py-6 sm:px-8 sm:py-8"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-text-primary text-[length:var(--text-h1)] font-bold">
                  Конструктор сметы
                </h1>
                <button
                  type="button"
                  onClick={() => store.resetConstructor()}
                  className="border-border-hairline bg-surface-elevated text-text-secondary hover:text-text-primary min-h-[2.75rem] rounded-[var(--radius-control)] border px-3.5 py-2 text-xs font-medium"
                >
                  Сбросить выбор
                </button>
              </div>
              <p className="text-text-secondary mt-1 text-sm">
                Выберите масштаб компании, готовый пакет или отдельные модули.
                Дублирующиеся услуги внутри пакета исключаются автоматически.
              </p>

              <div className="mt-6">
                <div className="text-text-muted text-xs font-bold tracking-wide uppercase">
                  1. Масштаб бизнеса
                </div>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {SCALE_OPTIONS.map((opt) => {
                    const active = store.scaleTier === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => store.setScaleTier(opt.key)}
                        className={`min-h-[2.75rem] rounded-[var(--radius-elevated)] border p-3.5 text-left transition ${
                          active
                            ? "border-accent-primary bg-accent-primary text-text-inverse"
                            : "border-border-hairline bg-surface-elevated text-text-primary hover:bg-surface-card"
                        }`}
                      >
                        <div className="text-sm font-semibold">{opt.label}</div>
                        <div
                          className={`tabular-price text-xs ${active ? "opacity-90" : "text-text-muted"}`}
                        >
                          {opt.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-text-muted text-xs font-bold tracking-wide uppercase">
                  2. Сложность инфраструктуры
                </div>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {INFRA_OPTIONS.map((opt) => {
                    const active = store.infraTier === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => store.setInfraTier(opt.key)}
                        className={`min-h-[2.75rem] rounded-[var(--radius-elevated)] border p-3.5 text-left transition ${
                          active
                            ? "border-accent-primary bg-accent-primary text-text-inverse"
                            : "border-border-hairline bg-surface-elevated text-text-primary hover:bg-surface-card"
                        }`}
                      >
                        <div className="text-sm font-semibold">{opt.label}</div>
                        <div
                          className={`tabular-price text-xs ${active ? "opacity-90" : "text-text-muted"}`}
                        >
                          {opt.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
            <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
              <div className="text-text-muted text-xs font-bold tracking-wide uppercase">
                3. Готовые пакетные решения (Выгоднее до 35%)
              </div>
              {catalogQuery.isLoading ? (
                <div className="text-text-muted mt-4 text-sm">
                  Загружаем каталог пакетов...
                </div>
              ) : catalogQuery.error ? (
                <div
                  role="alert"
                  className="bg-status-error-soft text-status-error mt-4 rounded-[var(--radius-control)] px-4 py-3 text-sm"
                >
                  Не удалось загрузить пакеты. Обновите страницу или попробуйте
                  позже.
                </div>
              ) : catalogQuery.data?.bundles.length ? (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {(catalogQuery.data?.bundles ?? []).map((bnd) => {
                    const isSelected = store.selectedBundleUid === bnd.uid;
                    return (
                      <button
                        key={bnd.uid}
                        type="button"
                        onClick={() =>
                          store.selectBundle(isSelected ? null : bnd.uid)
                        }
                        className={`virtual-unit-card flex flex-col justify-between rounded-[var(--radius-elevated)] border p-4 text-left transition ${
                          isSelected
                            ? "border-accent-primary bg-accent-soft ring-accent-primary ring-1"
                            : "border-border-hairline bg-surface-elevated hover:bg-surface-card"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="bg-surface-card text-text-primary rounded-[var(--radius-badge)] px-2 py-0.5 text-[11px] font-bold">
                              {bnd.tierBadge}
                            </span>
                            <span className="tabular-price text-text-muted text-xs font-medium">
                              SLA {bnd.slaDays} дн.
                            </span>
                          </div>
                          <div className="text-text-primary mt-2 font-bold">
                            {bnd.title}
                          </div>
                          <div className="text-text-secondary mt-1 text-xs">
                            {bnd.subtitle}
                          </div>
                        </div>
                        <div className="border-border-hairline text-text-primary mt-4 flex items-center justify-between border-t pt-2.5 text-sm font-bold">
                          <span className="tabular-price">
                            от {bnd.basePriceRub.toLocaleString("ru-RU")} ₽
                          </span>
                          <span className="text-accent-primary text-xs font-semibold">
                            {isSelected ? "Выбрано ✓" : "Выбрать"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="border-border-hairline bg-surface-elevated text-text-secondary mt-4 rounded-[var(--radius-elevated)] border p-4 text-sm">
                  Сейчас нет доступных пакетных решений. Можно собрать смету из
                  отдельных услуг.
                </div>
              )}
            </section>

            <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
              <div className="text-text-muted text-xs font-bold tracking-wide uppercase">
                4. Отдельные модули и услуги
              </div>
              <div className="mt-3 space-y-2.5">
                {(catalogQuery.data?.services ?? []).map((srv) => {
                  const isIncludedInBundle = includedServiceSet.has(srv.uid);
                  const isChecked =
                    isIncludedInBundle ||
                    store.selectedServiceUids.includes(srv.uid);
                  return (
                    <button
                      key={srv.uid}
                      type="button"
                      disabled={isIncludedInBundle}
                      onClick={() => store.toggleService(srv.uid)}
                      className={`virtual-unit-card flex w-full items-center justify-between gap-4 rounded-[var(--radius-elevated)] border p-4 text-left transition ${
                        isIncludedInBundle
                          ? "border-status-success bg-status-success-soft opacity-95"
                          : isChecked
                            ? "border-accent-primary bg-accent-primary text-text-inverse"
                            : "border-border-hairline bg-surface-elevated hover:bg-surface-card"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold">{srv.title}</span>
                          {isIncludedInBundle && (
                            <span className="bg-status-success text-text-inverse rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                              Включено в пакет (0 ₽)
                            </span>
                          )}
                        </div>
                        <div
                          className={`mt-0.5 text-xs ${isChecked && !isIncludedInBundle ? "opacity-90" : "text-text-secondary"}`}
                        >
                          {srv.shortSummary} · Срок {srv.slaDays} дн.
                        </div>
                      </div>
                      <div className="tabular-price shrink-0 text-right font-bold">
                        {isIncludedInBundle
                          ? "0 ₽"
                          : `от ${srv.basePriceRub.toLocaleString("ru-RU")} ₽`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
          <aside className="lg:col-span-1">
            <div className="border-border-hairline bg-surface-card sticky top-6 space-y-5 rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
              <div className="border-border-hairline border-b pb-4">
                <div className="text-text-muted text-xs font-bold uppercase">
                  Итоговая смета
                </div>
                <div className="tabular-price text-text-primary mt-1 text-3xl font-extrabold">
                  {calc.snapshot.finalTotalRub.toLocaleString("ru-RU")} ₽
                </div>
                <div className="text-text-secondary mt-1 text-xs">
                  Ориентировочный срок по SLA:{" "}
                  <span className="tabular-price text-text-primary font-semibold">
                    {calc.snapshot.estimatedSlaDays} раб. дн.
                  </span>
                </div>
              </div>

              {bundleRecommendation && (
                <div className="bg-status-success-soft text-status-success rounded-[var(--radius-elevated)] p-4 text-xs">
                  <div className="font-bold">
                    Выгоднее пакетом: экономия{" "}
                    <span className="tabular-price">
                      {bundleRecommendation.savingsRub.toLocaleString("ru-RU")}{" "}
                      ₽
                    </span>
                  </div>
                  <p className="mt-1">
                    Выбранные услуги входят в «
                    {bundleRecommendation.bundleTitle}» за{" "}
                    <span className="tabular-price">
                      {bundleRecommendation.bundlePriceRub.toLocaleString(
                        "ru-RU",
                      )}{" "}
                      ₽
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => store.acceptRecommendedBundleSwitch()}
                    className="bg-status-success text-text-inverse focus-visible:outline-border-focus mt-2.5 min-h-[2.75rem] w-full rounded-[var(--radius-control)] py-2 text-center font-semibold focus-visible:outline focus-visible:outline-2"
                  >
                    Переключиться на пакет
                  </button>
                </div>
              )}

              <div className="space-y-2 text-xs">
                {calc.snapshot.bundle && (
                  <div className="text-text-primary flex justify-between font-semibold">
                    <span>Пакет: {calc.snapshot.bundle.title}</span>
                    <span className="tabular-price">
                      {calc.snapshot.bundle.finalPriceRub.toLocaleString(
                        "ru-RU",
                      )}{" "}
                      ₽
                    </span>
                  </div>
                )}
                {calc.snapshot.extraServices.map((srv) => (
                  <div
                    key={srv.uid}
                    className="text-text-secondary flex justify-between"
                  >
                    <span>+ {srv.title}</span>
                    <span className="tabular-price">
                      {srv.finalPriceRub.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                ))}
                {!calc.snapshot.bundle &&
                  calc.snapshot.extraServices.length === 0 && (
                    <div className="text-text-muted py-4 text-center">
                      Выберите пакет или отдельные модули слева
                    </div>
                  )}
              </div>

              {calc.snapshot.finalTotalRub > 0 && (
                <div className="border-border-hairline border-t pt-4">
                  {leadSent ? (
                    <div className="bg-status-success-soft text-status-success rounded-[var(--radius-elevated)] p-4 text-xs">
                      <div className="font-bold">
                        Смета зафиксирована на 5 рабочих дней
                      </div>
                      <p className="mt-1">
                        Мы получили состав вашей сметы и свяжемся для активации
                        кабинета и счёта.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleBookEstimate} className="space-y-3">
                      <div className="text-text-primary text-xs font-bold">
                        Зафиксировать цену на 5 раб. дней и получить счёт
                      </div>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Ваше имя"
                        className="border-border-strong bg-surface-elevated text-text-primary focus:border-border-focus min-h-[2.75rem] w-full rounded-[var(--radius-control)] border px-3.5 py-2.5 text-base outline-none"
                        required
                      />
                      <input
                        type="text"
                        value={phoneOrTelegram}
                        onChange={(e) => setPhoneOrTelegram(e.target.value)}
                        placeholder="Телефон или @telegram"
                        className="border-border-strong bg-surface-elevated text-text-primary focus:border-border-focus min-h-[2.75rem] w-full rounded-[var(--radius-control)] border px-3.5 py-2.5 text-base outline-none"
                        required
                      />
                      <label className="text-text-secondary flex min-h-[2.75rem] cursor-pointer items-start gap-2 text-[11px]">
                        <input
                          type="checkbox"
                          checked={acceptedPrivacy}
                          onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                          className="border-border-strong accent-accent-primary focus-visible:outline-border-focus mt-0.5 h-4 w-4 shrink-0 rounded focus-visible:outline focus-visible:outline-2"
                          required
                        />
                        <span>
                          Согласен на обработку персональных данных в
                          соответствии с{" "}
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
                          .
                        </span>
                      </label>
                      {captureLead.error && (
                        <div
                          role="alert"
                          className="bg-status-error-soft text-status-error rounded-[var(--radius-control)] px-4 py-3 text-xs"
                        >
                          {captureLead.error.message}
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={
                          captureLead.isPending ||
                          !acceptedPrivacy ||
                          catalogQuery.isLoading
                        }
                        className="bg-accent-primary text-text-inverse hover:bg-accent-hover min-h-[2.75rem] w-full rounded-[var(--radius-control)] py-3 text-xs font-semibold shadow-[var(--shadow-cta-glow)] disabled:opacity-50"
                      >
                        {captureLead.isPending
                          ? "Сохраняем смету..."
                          : "Зафиксировать смету и продолжить"}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
