"use client";

import React, { useState } from "react";
import Link from "next/link";
import { api } from "~/trpc/react";

export default function GeoRadarPage() {
  const [domainUrl, setDomainUrl] = useState("");
  const [reportHash, setReportHash] = useState<string | null>(null);
  const [reportData, setReportData] = useState<{
    domain?: string;
    geoVisibilityScore?: number;
    searchReadinessScore?: number;
    summary?: string;
    topGaps?: string[];
  } | null>(null);

  const [contactName, setContactName] = useState("");
  const [phoneOrTelegram, setPhoneOrTelegram] = useState("");
  const [businessGoal, setBusinessGoal] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const runRadarMutation = api.public.runGeoRadar.useMutation({
    onSuccess: (res) => {
      setReportHash(res.hash);
      setReportData(res.report as typeof reportData);
      setLeadSent(false);
    },
  });

  const captureLeadMutation = api.public.captureLeadFromTool.useMutation({
    onSuccess: () => setLeadSent(true),
  });

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainUrl.trim()) return;
    runRadarMutation.mutate({ domainUrl: domainUrl.trim() });
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !phoneOrTelegram.trim() || !acceptedPrivacy)
      return;
    captureLeadMutation.mutate({
      reportHash: reportHash ?? undefined,
      contactName: contactName.trim(),
      phoneOrTelegram: phoneOrTelegram.trim(),
      businessGoal: businessGoal.trim() || undefined,
      acceptedPrivacyPolicy: true,
    });
  };

  const radarLimitReached =
    runRadarMutation.error?.data?.code === "TOO_MANY_REQUESTS";
  const radarUnavailable =
    runRadarMutation.error?.data?.code === "SERVICE_UNAVAILABLE";

  const copyShareUrl = () => {
    if (!reportHash) return;
    void navigator.clipboard.writeText(
      `${window.location.origin}/r/${reportHash}`,
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };
  return (
    <main
      data-density="storefront"
      className="bg-surface-base text-text-primary min-h-screen px-4 py-6 sm:px-8 sm:py-8"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)] sm:p-8">
          <span className="bg-accent-soft text-accent-primary inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold">
            Бесплатный AI-диагност видимости
          </span>
          <h1 className="text-text-primary mt-3 text-[length:var(--text-h1)] font-bold">
            Умный GEO-Радар вашего бизнеса
          </h1>
          <p className="text-text-secondary mt-2 max-w-2xl text-[length:var(--text-body)]">
            Проверьте за 15 секунд, рекомендуют ли ваш сайт Алиса, Яндекс Нейро,
            ChatGPT и Perplexity.
          </p>

          <form
            onSubmit={handleAnalyze}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            aria-busy={runRadarMutation.isPending}
          >
            <input
              type="text"
              value={domainUrl}
              onChange={(e) => setDomainUrl(e.target.value)}
              placeholder="Введите адрес сайта, например: klinika-msk.ru"
              className="border-border-strong bg-surface-elevated text-text-primary focus:border-border-focus focus:bg-surface-card min-h-[2.75rem] flex-1 rounded-[var(--radius-control)] border px-4 py-3 text-base outline-none"
              required
            />
            <button
              type="submit"
              disabled={runRadarMutation.isPending}
              className="bg-accent-primary text-text-inverse hover:bg-accent-hover min-h-[2.75rem] rounded-[var(--radius-control)] px-6 py-3 text-sm font-semibold shadow-[var(--shadow-cta-glow)] transition disabled:opacity-60"
              aria-live="polite"
            >
              {runRadarMutation.isPending ? "Сканируем..." : "Проверить сайт"}
            </button>
          </form>

          {runRadarMutation.error && (
            <div
              role="alert"
              className="bg-status-error-soft text-status-error mt-4 rounded-[var(--radius-control)] px-4 py-3 text-sm"
            >
              {radarLimitReached
                ? "Бесплатная проверка на сегодня уже использована. Попробуйте снова завтра."
                : radarUnavailable
                  ? "GEO-Радар временно недоступен. Попробуйте позже."
                  : runRadarMutation.error.message}
            </div>
          )}
          {!reportData &&
            !runRadarMutation.isPending &&
            !runRadarMutation.error && (
              <p className="text-text-muted mt-4 text-sm" aria-live="polite">
                Введите адрес сайта, чтобы получить отчёт и список точек роста.
              </p>
            )}
        </section>

        {reportData && reportHash && (
          <section className="space-y-6">
            <div className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)] sm:p-8">
              <div className="border-border-hairline flex flex-wrap items-center justify-between gap-4 border-b pb-5">
                <div>
                  <div className="text-text-muted text-xs font-semibold uppercase">
                    Результат диагностики
                  </div>
                  <h2 className="text-text-primary mt-1 text-[length:var(--text-h2)] font-bold">
                    {reportData.domain}
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={copyShareUrl}
                    className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base min-h-[2.75rem] rounded-[var(--radius-control)] border px-4 py-2 text-xs font-semibold"
                  >
                    {copiedLink ? "Ссылка скопирована" : "Скопировать /r/"}
                  </button>
                  <Link
                    href={`/r/${reportHash}`}
                    className="bg-accent-primary text-text-inverse hover:bg-accent-hover inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-4 py-2 text-xs font-semibold"
                  >
                    Открыть отчёт
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="bg-status-warning-soft rounded-[var(--radius-elevated)] p-5">
                  <div className="text-status-warning text-xs font-semibold uppercase">
                    Индекс AI-видимости (GEO)
                  </div>
                  <div className="tabular-price text-text-primary mt-1 text-3xl font-extrabold">
                    {reportData.geoVisibilityScore ?? 0}{" "}
                    <span className="text-text-secondary text-base font-medium">
                      / 100
                    </span>
                  </div>
                </div>
                <div className="bg-status-info-soft rounded-[var(--radius-elevated)] p-5">
                  <div className="text-status-info text-xs font-semibold uppercase">
                    Поисковый фундамент (SEO/AEO)
                  </div>
                  <div className="tabular-price text-text-primary mt-1 text-3xl font-extrabold">
                    {reportData.searchReadinessScore ?? 0}{" "}
                    <span className="text-text-secondary text-base font-medium">
                      / 100
                    </span>
                  </div>
                </div>
              </div>

              {reportData.summary && (
                <p className="text-text-secondary mt-5 text-sm">
                  {reportData.summary}
                </p>
              )}
              {(reportData.topGaps?.length ?? 0) > 0 ? (
                <ul className="mt-5 space-y-2.5">
                  {reportData.topGaps?.map((gap, idx) => (
                    <li
                      key={idx}
                      className="border-border-hairline bg-surface-elevated text-text-primary flex items-start gap-3 rounded-[var(--radius-elevated)] border px-4 py-3 text-sm"
                    >
                      <span className="bg-accent-primary text-text-inverse mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                        {idx + 1}
                      </span>
                      <span>{gap}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="bg-surface-elevated text-text-secondary mt-5 rounded-[var(--radius-elevated)] p-4 text-sm">
                  Для этого сайта пока не найдено точек роста.
                </p>
              )}
            </div>

            <div className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)] sm:p-8">
              <h3 className="text-text-primary text-lg font-bold">
                Получить полный план внедрения под ваш бизнес
              </h3>
              {leadSent ? (
                <div className="bg-status-success-soft text-status-success mt-4 rounded-[var(--radius-elevated)] p-5 text-sm">
                  <div className="font-bold">
                    Заявка принята и передана в работу
                  </div>
                  <Link
                    href="/constructor"
                    className="bg-accent-primary text-text-inverse mt-3 inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-5 py-2.5 text-xs font-semibold"
                  >
                    Перейти в Конструктор смет →
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ваше имя"
                      className="border-border-strong bg-surface-elevated text-text-primary focus:border-border-focus focus:bg-surface-card min-h-[2.75rem] rounded-[var(--radius-control)] border px-4 py-3 text-base outline-none"
                      required
                    />
                    <input
                      type="text"
                      value={phoneOrTelegram}
                      onChange={(e) => setPhoneOrTelegram(e.target.value)}
                      placeholder="Телефон или @telegram"
                      className="border-border-strong bg-surface-elevated text-text-primary focus:border-border-focus focus:bg-surface-card min-h-[2.75rem] rounded-[var(--radius-control)] border px-4 py-3 text-base outline-none"
                      required
                    />
                  </div>
                  <textarea
                    value={businessGoal}
                    onChange={(e) => setBusinessGoal(e.target.value)}
                    placeholder="Кратко о задаче бизнеса"
                    rows={2}
                    className="border-border-strong bg-surface-elevated text-text-primary focus:border-border-focus focus:bg-surface-card w-full rounded-[var(--radius-control)] border px-4 py-3 text-base outline-none"
                  />
                  <label className="text-text-secondary flex min-h-[2.75rem] cursor-pointer items-start gap-2.5 text-xs">
                    <input
                      type="checkbox"
                      checked={acceptedPrivacy}
                      onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                      className="border-border-strong accent-accent-primary focus-visible:outline-border-focus mt-0.5 h-4 w-4 shrink-0 rounded focus-visible:outline focus-visible:outline-2"
                      required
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
                      .
                    </span>
                  </label>
                  {captureLeadMutation.error && (
                    <div
                      role="alert"
                      className="bg-status-error-soft text-status-error rounded-[var(--radius-control)] px-4 py-3 text-sm"
                    >
                      {captureLeadMutation.error.message}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={captureLeadMutation.isPending || !acceptedPrivacy}
                    className="bg-accent-primary text-text-inverse hover:bg-accent-hover min-h-[2.75rem] rounded-[var(--radius-control)] px-6 py-3 text-sm font-semibold disabled:opacity-50"
                  >
                    {captureLeadMutation.isPending
                      ? "Отправляем..."
                      : "Получить разбор и демо-доступ"}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
