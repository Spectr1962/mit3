"use client";

import React, { Suspense, useState } from "react";
import { notFound, useSearchParams } from "next/navigation";
import { api } from "~/trpc/react";
import type { RouterOutputs } from "~/trpc/react";

const metricOptions = [
  { value: "visits", label: "Визиты" },
  { value: "applications", label: "Заявки" },
  { value: "yandex_position", label: "Средняя позиция Яндекс" },
  { value: "google_position", label: "Средняя позиция Google" },
  { value: "geo_visibility", label: "GEO-видимость" },
  { value: "qualified_leads", label: "Квалифицированные лиды" },
  { value: "cpl_rub", label: "Стоимость заявки, ₽" },
  { value: "geo_index", label: "GEO-индекс" },
  { value: "dialogs_count", label: "Количество диалогов" },
  { value: "avg_response_sec", label: "Среднее время ответа, сек." },
] as const;

type MetricKey = (typeof metricOptions)[number]["value"];
type MetricWorkspace = RouterOutputs["cp"]["listMetricWorkspaces"][number];

function MetricEntryForm({
  workspaces,
  initialWorkspaceId,
}: {
  workspaces: MetricWorkspace[];
  initialWorkspaceId: string;
}) {
  const utils = api.useUtils();
  const [workspaceId, setWorkspaceId] = useState(() =>
    workspaces.some((workspace) => workspace.id === initialWorkspaceId)
      ? initialWorkspaceId
      : "",
  );
  const [metricKey, setMetricKey] = useState<MetricKey>("visits");
  const [metricValue, setMetricValue] = useState("");
  const [recordedAt, setRecordedAt] = useState("");
  const [validationError, setValidationError] = useState("");
  const [validationField, setValidationField] = useState<
    "value" | "date" | null
  >(null);
  const [serverError, setServerError] = useState(false);
  const [saved, setSaved] = useState(false);

  const saveMetric = api.cp.upsertMetricSnapshot.useMutation({
    onSuccess: async () => {
      setMetricValue("");
      setRecordedAt("");
      setValidationError("");
      setValidationField(null);
      setServerError(false);
      setSaved(true);
      await utils.workspace.getDashboardState.invalidate();
    },
    onError: () => {
      setSaved(false);
      setServerError(true);
    },
  });

  const validate = () => {
    const parsedValue = Number(metricValue);
    if (
      !metricValue.trim() ||
      !Number.isFinite(parsedValue) ||
      parsedValue < 0
    ) {
      setValidationError("Введите корректное значение");
      setValidationField("value");
      return null;
    }

    if (
      (metricKey === "yandex_position" || metricKey === "google_position") &&
      (parsedValue < 1 || parsedValue > 100)
    ) {
      setValidationError("Укажите позицию от 1 до 100");
      setValidationField("value");
      return null;
    }

    if (
      (metricKey === "geo_visibility" || metricKey === "geo_index") &&
      parsedValue > 100
    ) {
      setValidationError("Укажите индекс от 0 до 100");
      setValidationField("value");
      return null;
    }

    if (recordedAt) {
      const date = new Date(recordedAt);
      if (Number.isNaN(date.getTime())) {
        setValidationError("Введите корректную дату и время");
        setValidationField("date");
        return null;
      }
      if (date.getTime() > Date.now() + 5 * 60 * 1000) {
        setValidationError(
          "Дата записи не может быть более чем на 5 минут позднее текущего времени",
        );
        setValidationField("date");
        return null;
      }
    }

    setValidationError("");
    setValidationField(null);
    return parsedValue;
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!workspaceId) return;
    const value = validate();
    if (value === null) return;

    setSaved(false);
    setServerError(false);
    saveMetric.mutate({
      workspaceId,
      metricKey,
      metricValue: value,
      ...(recordedAt ? { recordedAt: new Date(recordedAt) } : {}),
    });
  };

  const positionMetric =
    metricKey === "yandex_position" || metricKey === "google_position";
  const geoMetric = metricKey === "geo_visibility" || metricKey === "geo_index";
  const errorClass = "border-status-error text-status-error";
  const inputClass =
    "min-h-[2.75rem] w-full rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-3 text-sm text-text-primary outline-none focus:border-accent-primary";

  return (
    <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-5 shadow-[var(--shadow-card-light)] sm:p-6">
      <div className="mb-4">
        <h2 className="text-text-primary text-base font-bold">
          Метрики для баланса продаж
        </h2>
        <p className="text-text-secondary mt-1 text-sm">
          Вносите только значения, подтверждённые источником данных. Не
          записывайте отсутствующие показатели как ноль.
        </p>
      </div>
      <form
        onSubmit={submit}
        className="grid gap-3 md:grid-cols-2 lg:grid-cols-4"
      >
        <label className="text-text-secondary block text-xs font-semibold">
          Рабочее пространство
          <select
            required
            value={workspaceId}
            onChange={(event) => {
              setWorkspaceId(event.target.value);
              setSaved(false);
              setServerError(false);
            }}
            disabled={saveMetric.isPending}
            className={`${inputClass} mt-1`}
          >
            <option value="" disabled>
              Выберите рабочее пространство
            </option>
            {workspaces.map((workspace) => (
              <option key={workspace.id} value={workspace.id}>
                {workspace.companyName?.trim() || workspace.slug}
              </option>
            ))}
          </select>
        </label>
        <label className="text-text-secondary block text-xs font-semibold">
          Показатель
          <select
            value={metricKey}
            onChange={(event) => {
              setMetricKey(event.target.value as MetricKey);
              setValidationError("");
              setValidationField(null);
              setSaved(false);
            }}
            disabled={saveMetric.isPending}
            className={`${inputClass} mt-1`}
          >
            {metricOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-text-secondary block text-xs font-semibold">
          Значение
          <input
            type="number"
            min="0"
            step={positionMetric || geoMetric ? "0.1" : "1"}
            required
            value={metricValue}
            onChange={(event) => {
              setMetricValue(event.target.value);
              setValidationError("");
              setValidationField(null);
              setSaved(false);
            }}
            disabled={saveMetric.isPending}
            aria-invalid={validationField === "value"}
            className={`${inputClass} mt-1 ${validationField === "value" ? errorClass : ""}`}
          />
          {validationField === "value" && (
            <p role="alert" className="text-status-error mt-1 text-xs">
              {validationError}
            </p>
          )}
        </label>
        <label className="text-text-secondary block text-xs font-semibold">
          Дата и время
          <input
            type="datetime-local"
            value={recordedAt}
            onChange={(event) => {
              setRecordedAt(event.target.value);
              setValidationError("");
              setValidationField(null);
              setSaved(false);
            }}
            disabled={saveMetric.isPending}
            aria-invalid={validationField === "date"}
            className={`${inputClass} mt-1 ${validationField === "date" ? errorClass : ""}`}
          />
          {validationField === "date" && (
            <p role="alert" className="text-status-error mt-1 text-xs">
              {validationError}
            </p>
          )}
        </label>
        <div className="md:col-span-2 lg:col-span-4">
          {serverError && (
            <p
              role="alert"
              className="bg-status-error-soft text-status-error mb-2 rounded-[var(--radius-elevated)] p-3 text-sm"
            >
              Не удалось сохранить показатель. Проверьте данные и попробуйте
              снова.
            </p>
          )}
          {saved && (
            <p
              role="status"
              className="bg-status-success-soft text-status-success mb-2 rounded-[var(--radius-elevated)] p-3 text-sm"
            >
              Показатель сохранён
            </p>
          )}
          <button
            type="submit"
            disabled={saveMetric.isPending || !workspaceId}
            className="bg-accent-primary text-text-inverse hover:bg-accent-hover inline-flex min-h-[2.75rem] w-full items-center justify-center rounded-[var(--radius-control)] px-5 py-2 text-sm font-semibold shadow-[var(--shadow-cta-glow)] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
          >
            {saveMetric.isPending ? "Сохраняем..." : "Сохранить показатель"}
          </button>
        </div>
      </form>
    </section>
  );
}

function ControlPlaneDayConsoleContent() {
  const searchParams = useSearchParams();
  const workspaceId = searchParams.get("ws") ?? "";
  const utils = api.useUtils();
  const consoleQuery = api.cp.getDayConsole.useQuery(undefined, {
    retry: false,
  });
  const workspacesQuery = api.cp.listMetricWorkspaces.useQuery(undefined, {
    retry: false,
    enabled: consoleQuery.data?.canEditMetrics === true,
  });

  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});
  const [dryRunResult, setDryRunResult] = useState<Array<{
    uid: string;
    title: string;
    oldPriceRub: number;
    newPriceRub: number;
    deltaPct: number;
  }> | null>(null);

  const resolveItemMutation = api.cp.resolveActionItem.useMutation({
    onSuccess: () => {
      void utils.cp.getDayConsole.invalidate();
    },
  });

  const toggleSettingMutation = api.cp.toggleSystemSetting.useMutation({
    onSuccess: () => {
      void utils.cp.getDayConsole.invalidate();
    },
  });

  const updatePricesMutation = api.cp.previewAndApplyCatalogPrices.useMutation({
    onSuccess: (res) => {
      setDryRunResult(res.diffs);
      if (res.applied) {
        setPriceDrafts({});
        void utils.cp.getDayConsole.invalidate();
      }
    },
  });

  if (
    consoleQuery.error?.data?.code === "NOT_FOUND" ||
    consoleQuery.error?.data?.code === "UNAUTHORIZED"
  ) {
    notFound();
  }

  const pulse = consoleQuery.data?.financialPulse;
  const npdPct = pulse
    ? Math.min(
        100,
        Math.round((pulse.npdAnnualIncomeRub / pulse.npdAnnualLimitRub) * 100),
      )
    : 0;

  const radarSetting = consoleQuery.data?.settings.find(
    (s) => s.key === "enable_public_geo_radar",
  );
  const isRadarEnabled =
    (radarSetting?.valueJson as { enabled?: boolean } | undefined)?.enabled !==
    false;

  const taxSetting = consoleQuery.data?.settings.find(
    (s) => s.key === "billing_tax_mode",
  );
  const currentTaxMode =
    (taxSetting?.valueJson as { mode?: "NPD" | "IP" } | undefined)?.mode ??
    "NPD";

  const handlePriceAction = (dryRunOnly: boolean) => {
    const parsedServicePrices: Record<string, number> = {};
    for (const [uid, rawVal] of Object.entries(priceDrafts)) {
      const num = Number(rawVal);
      if (Number.isFinite(num) && num > 0) {
        parsedServicePrices[uid] = Math.round(num);
      }
    }
    updatePricesMutation.mutate({
      newServicePrices: parsedServicePrices,
      newBundlePrices: {},
      dryRunOnly,
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              Скрытый периметр · Step-Up Active
            </span>
            <h1 className="mt-2 text-2xl font-bold text-white">
              Пульт дня владельца MIT3
            </h1>
          </div>
          <div className="text-xs text-slate-400">
            Режим управления: только исключения и контроль маржи
          </div>
        </header>

        {consoleQuery.isLoading && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-sm text-slate-400">
            Загружаем телеметрию и очередь задач...
          </div>
        )}

        {pulse && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="text-xs font-medium text-slate-400">
                Выручка за сегодня
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white">
                {pulse.todayRevenueRub.toLocaleString("ru-RU")} ₽
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="text-xs font-medium text-slate-400">
                Расход LLM за сегодня
              </div>
              <div className="mt-1 text-2xl font-extrabold text-amber-400">
                {pulse.todayAiCostRub.toLocaleString("ru-RU")} ₽
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="text-xs font-medium text-slate-400">
                Чистая маржа дня
              </div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400">
                {pulse.todayNetMarginRub.toLocaleString("ru-RU")} ₽
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                <span>Лимит Самозанятого (НПД)</span>
                <span
                  className={
                    npdPct >= 80 ? "font-bold text-red-400" : "text-slate-300"
                  }
                >
                  {npdPct}%
                </span>
              </div>
              <div className="mt-1 text-lg font-bold text-white">
                {pulse.npdAnnualIncomeRub.toLocaleString("ru-RU")} / 2 400 000 ₽
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full ${npdPct >= 80 ? "bg-red-500" : "bg-emerald-500"}`}
                  style={{ width: `${npdPct}%` }}
                />
              </div>
            </div>
          </section>
        )}
        {consoleQuery.data && (
          <div className="space-y-6">
            {!consoleQuery.data.canEditMetrics ? (
              <section className="bg-status-warning-soft text-status-warning rounded-[var(--radius-card)] p-5 text-sm">
                Доступен только просмотр: изменения заблокированы в режиме
                impersonation.
              </section>
            ) : workspacesQuery.isLoading ? (
              <section className="border-border-hairline bg-surface-card text-text-secondary rounded-[var(--radius-card)] border p-5 text-sm">
                <h2 className="text-text-primary font-bold">
                  Метрики для баланса продаж
                </h2>
                <p className="mt-1">Загружаем список рабочих пространств...</p>
              </section>
            ) : workspacesQuery.isError ? (
              <section className="bg-status-error-soft text-status-error rounded-[var(--radius-card)] p-5 text-sm">
                <h2 className="font-bold">Не удалось загрузить пространства</h2>
                <button
                  type="button"
                  onClick={() => void workspacesQuery.refetch()}
                  className="border-border-strong text-text-primary mt-3 inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border px-4 font-semibold"
                >
                  Повторить
                </button>
              </section>
            ) : workspacesQuery.isSuccess ? (
              workspacesQuery.data.length > 0 ? (
                <MetricEntryForm
                  workspaces={workspacesQuery.data}
                  initialWorkspaceId={workspaceId}
                />
              ) : (
                <section className="border-border-hairline bg-surface-card text-text-secondary rounded-[var(--radius-card)] border p-5 text-sm">
                  <h2 className="text-text-primary font-bold">
                    Метрики для баланса продаж
                  </h2>
                  <p className="mt-1">Нет доступного рабочего пространства.</p>
                </section>
              )
            ) : null}
            <div className="grid gap-6 lg:grid-cols-3">
              <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 lg:col-span-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h2 className="text-base font-bold text-white">
                    Лента отклонений (Action Queue ·{" "}
                    {consoleQuery.data.actionQueue.length})
                  </h2>
                  <span className="text-xs text-slate-400">
                    Сортировка по срочности
                  </span>
                </div>

                {consoleQuery.data.actionQueue.length === 0 ? (
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-6 text-center text-sm text-slate-400">
                    Срочных отклонений нет. Все автоматические процессы работают
                    штатно.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {consoleQuery.data.actionQueue.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4"
                      >
                        <div>
                          <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                            {item.type}
                          </span>
                          <div className="mt-1.5 text-sm font-semibold text-white">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500">
                            {new Date(item.createdAt).toLocaleString("ru-RU")}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={resolveItemMutation.isPending}
                          onClick={() =>
                            resolveItemMutation.mutate({ id: item.id })
                          }
                          className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                        >
                          Закрыть тикет
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <aside className="space-y-6">
                <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                  <h2 className="text-base font-bold text-white">
                    Рубильники и Налоговый контур
                  </h2>

                  <div className="mt-4 space-y-4 text-xs">
                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3.5">
                      <div>
                        <div className="font-bold text-white">
                          Публичный GEO-Радар
                        </div>
                        <div className="text-slate-400">
                          Лимит 1 500 ₽/сутки
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          toggleSettingMutation.mutate({
                            key: "enable_public_geo_radar",
                            valueJson: {
                              enabled: !isRadarEnabled,
                              dailyBudgetRub: 1500,
                            },
                          })
                        }
                        className={`rounded-lg px-3 py-1.5 font-bold ${
                          isRadarEnabled
                            ? "bg-emerald-600 text-white"
                            : "bg-red-600 text-white"
                        }`}
                      >
                        {isRadarEnabled ? "ВКЛЮЧЕН" : "ОСТАНОВЛЕН"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3.5">
                      <div>
                        <div className="font-bold text-white">
                          Режим биллинга
                        </div>
                        <div className="text-slate-400">
                          Переключатель НПД → ИП
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          toggleSettingMutation.mutate({
                            key: "billing_tax_mode",
                            valueJson: {
                              mode: currentTaxMode === "NPD" ? "IP" : "NPD",
                              annualLimitRub: 2400000,
                            },
                          })
                        }
                        className="rounded-lg bg-blue-600 px-3 py-1.5 font-bold text-white hover:bg-blue-500"
                      >
                        {currentTaxMode === "NPD"
                          ? "Самозанятый (НПД)"
                          : "ИП (ЮKassa + ЭДО)"}
                      </button>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                  <h2 className="text-base font-bold text-white">
                    Быстрая правка цены (Dry-Run)
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Укажите UID услуги (например srv_001) и новую цену в рублях.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Новая цена srv_001"
                      value={priceDrafts.srv_001 ?? ""}
                      onChange={(e) =>
                        setPriceDrafts({
                          ...priceDrafts,
                          srv_001: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => handlePriceAction(true)}
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-800 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                    >
                      Предпросмотр Diff
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePriceAction(false)}
                      className="flex-1 rounded-xl bg-blue-600 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      Применить
                    </button>
                  </div>

                  {dryRunResult && (
                    <div className="mt-3 space-y-1.5 rounded-xl bg-slate-950 p-3 text-xs">
                      {dryRunResult.length === 0 ? (
                        <div className="text-slate-500">
                          Изменений не обнаружено
                        </div>
                      ) : (
                        dryRunResult.map((d) => (
                          <div
                            key={d.uid}
                            className="flex justify-between text-slate-300"
                          >
                            <span>{d.title}</span>
                            <span className="font-bold text-emerald-400">
                              {d.oldPriceRub} → {d.newPriceRub} ₽ (
                              {d.deltaPct > 0
                                ? `+${d.deltaPct}%`
                                : `${d.deltaPct}%`}
                              )
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </section>
              </aside>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function ControlPlaneDayConsolePage() {
  return (
    <Suspense
      fallback={
        <div className="text-text-muted p-8 text-center text-sm">
          Загрузка пульта...
        </div>
      }
    >
      <ControlPlaneDayConsoleContent />
    </Suspense>
  );
}
