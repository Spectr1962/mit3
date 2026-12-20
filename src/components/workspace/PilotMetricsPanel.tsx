"use client";

import Link from "next/link";
import type { RouterOutputs } from "~/trpc/react";

type PilotMetrics =
  RouterOutputs["workspace"]["getDashboardState"]["pilotMetrics"];

interface PilotMetricsPanelProps {
  data?: PilotMetrics;
  workspaceId: string;
  canEdit: boolean;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const cardClass =
  "rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-5 shadow-[var(--shadow-card-light)]";

function formatNumber(value: number | null | undefined, fractionDigits = 0) {
  if (value === null || value === undefined || !Number.isFinite(value))
    return null;
  return value.toLocaleString("ru-RU", {
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: 0,
  });
}

function formatDate(value: Date | string | null | undefined) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `${date.toLocaleString("ru-RU", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "UTC",
  })} UTC`;
}

function MetricValue({
  value,
  unit,
  fractionDigits,
}: {
  value: number | null | undefined;
  unit: string;
  fractionDigits?: number;
}) {
  const formatted = formatNumber(value, fractionDigits);
  return formatted === null ? (
    <div>
      <div className="text-text-secondary mt-2 text-lg font-bold">
        Нет данных
      </div>
      <p className="text-text-muted mt-1 text-xs">Добавьте данные в пульте</p>
    </div>
  ) : (
    <div className="mt-2">
      <span className="text-text-primary text-2xl font-extrabold tabular-nums">
        {formatted}
      </span>
      <span className="text-text-secondary ml-1.5 text-xs">{unit}</span>
    </div>
  );
}

function RetryBlock({
  title,
  onRetry,
}: {
  title: string;
  onRetry: () => void;
}) {
  return (
    <div className="bg-status-error-soft text-status-error rounded-[var(--radius-elevated)] p-4 text-sm">
      <p className="font-semibold">{title}</p>
      <button
        type="button"
        onClick={onRetry}
        className="border-border-strong text-text-primary hover:bg-surface-card mt-3 inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border px-4 font-semibold"
      >
        Повторить
      </button>
    </div>
  );
}

function latestUpdate(data: PilotMetrics) {
  const recordedAtValues = [
    data.kpis.visits?.recordedAt,
    data.kpis.applications?.recordedAt,
    data.kpis.yandexPosition?.recordedAt,
    data.kpis.googleGeo.googlePosition?.recordedAt,
    data.kpis.googleGeo.geoVisibility?.recordedAt,
  ].filter((value): value is Date => value !== null && value !== undefined);
  const latest = recordedAtValues
    .map((value) => new Date(value))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((left, right) => right.getTime() - left.getTime())[0];
  return latest ? formatDate(latest) : null;
}

function MetricChart({
  data,
  workspaceId,
  canEdit,
}: {
  data: PilotMetrics;
  workspaceId: string;
  canEdit: boolean;
}) {
  const points = data.series.filter(
    (point) => point.visits !== null || point.applications !== null,
  );
  const visits = points.flatMap((point) =>
    point.visits === null ? [] : [point.visits],
  );
  const applications = points.flatMap((point) =>
    point.applications === null ? [] : [point.applications],
  );
  if (visits.length === 0 && applications.length === 0) {
    return (
      <div className="bg-surface-elevated rounded-[var(--radius-elevated)] p-5">
        <h3 className="text-text-primary font-semibold">
          Пока нет данных по визитам и заявкам
        </h3>
        <p className="text-text-secondary mt-1 text-sm">
          Добавьте подтверждённые показатели, чтобы увидеть динамику.
        </p>
        {canEdit ? (
          <Link
            href={`/workspace/cp?ws=${encodeURIComponent(workspaceId)}`}
            className="text-accent-primary mt-3 inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-2 text-sm font-semibold underline underline-offset-4"
          >
            Открыть пульт ввода
          </Link>
        ) : (
          <p className="text-text-muted mt-3 text-xs">
            Данные пока не добавлены.
          </p>
        )}
      </div>
    );
  }

  const maxValue = Math.max(1, ...visits, ...applications);
  const xForIndex = (index: number) =>
    data.series.length <= 1
      ? 360
      : 24 + (index / (data.series.length - 1)) * 672;
  const makePath = (key: "visits" | "applications") => {
    const available = data.series.flatMap((point, index) => {
      const value = point[key];
      return value === null
        ? []
        : [
            {
              x: xForIndex(index),
              y: 210 - (value / maxValue) * 184,
            },
          ];
    });
    return available
      .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
      .join(" ");
  };

  return (
    <div>
      <div className="text-text-secondary mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="bg-accent-primary h-2.5 w-2.5 rounded-full"
          />
          Визиты
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="bg-status-success h-2.5 w-2.5 rounded-full"
          />
          Заявки
        </span>
        <span className="text-text-muted ml-auto">Количество</span>
      </div>
      <svg
        role="img"
        aria-label="График визитов и заявок по дням"
        viewBox="0 0 720 240"
        className="block h-auto w-full"
      >
        {[26, 72, 118, 164, 210].map((y) => (
          <line
            key={y}
            x1="24"
            x2="696"
            y1={y}
            y2={y}
            stroke="var(--color-border-hairline)"
            strokeWidth="1"
          />
        ))}
        {visits.length > 0 && (
          <path
            d={makePath("visits")}
            fill="none"
            stroke="var(--color-accent-primary)"
            strokeWidth="3"
          />
        )}
        {applications.length > 0 && (
          <path
            d={makePath("applications")}
            fill="none"
            stroke="var(--color-status-success)"
            strokeWidth="3"
          />
        )}
        {points.map((point) => {
          const index = data.series.findIndex(
            (seriesPoint) => seriesPoint.date === point.date,
          );
          const x = xForIndex(index);
          return (
            <g key={point.date}>
              {point.visits !== null && (
                <circle
                  cx={x}
                  cy={210 - (point.visits / maxValue) * 184}
                  r="4"
                  fill="var(--color-accent-primary)"
                >
                  <title>{`${point.date} · Визиты: ${formatNumber(point.visits)}`}</title>
                </circle>
              )}
              {point.applications !== null && (
                <circle
                  cx={x}
                  cy={210 - (point.applications / maxValue) * 184}
                  r="4"
                  fill="var(--color-status-success)"
                >
                  <title>{`${point.date} · Заявки: ${formatNumber(point.applications)}`}</title>
                </circle>
              )}
            </g>
          );
        })}
      </svg>
      <div className="text-text-muted mt-1 flex justify-between text-xs">
        <span>{points[0]?.date}</span>
        <span>{points[points.length - 1]?.date}</span>
      </div>
      <p className="text-text-muted mt-2 text-xs">
        {latestUpdate(data)
          ? `Обновлено: ${latestUpdate(data)}`
          : "Данные загружены"}
      </p>
    </div>
  );
}

export function PilotMetricsPanel({
  data,
  workspaceId,
  canEdit,
  isLoading,
  isError,
  onRetry,
}: PilotMetricsPanelProps) {
  const kpis = data?.kpis;
  const positions = data?.positions ?? [];
  const hasPositions = positions.some((position) => position.value !== null);

  return (
    <section
      aria-label="Показатели рабочего пространства"
      className="space-y-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-text-primary text-base font-bold">
          Показатели проекта
        </h2>
        <span className="text-text-muted text-xs">Последние 30 дней</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <article className={cardClass}>
          <h2 className="text-text-secondary text-sm font-semibold">Визиты</h2>
          {isLoading ? (
            <div className="bg-surface-elevated mt-3 h-8 animate-pulse rounded" />
          ) : isError ? (
            <RetryBlock
              title="Не удалось загрузить показатели"
              onRetry={onRetry}
            />
          ) : (
            <MetricValue value={kpis?.visits?.metricValue} unit="визитов" />
          )}
          {!isLoading && !isError && kpis?.visits?.recordedAt && (
            <p className="text-text-muted mt-2 text-xs">
              Обновлено: {formatDate(kpis.visits.recordedAt)}
            </p>
          )}
        </article>
        <article className={cardClass}>
          <h2 className="text-text-secondary text-sm font-semibold">Заявки</h2>
          {isLoading ? (
            <div className="bg-surface-elevated mt-3 h-8 animate-pulse rounded" />
          ) : isError ? (
            <RetryBlock
              title="Не удалось загрузить показатели"
              onRetry={onRetry}
            />
          ) : (
            <MetricValue
              value={kpis?.applications?.metricValue}
              unit="заявок"
            />
          )}
          {!isLoading && !isError && kpis?.applications?.recordedAt && (
            <p className="text-text-muted mt-2 text-xs">
              Обновлено: {formatDate(kpis.applications.recordedAt)}
            </p>
          )}
        </article>
        <article className={cardClass}>
          <h2 className="text-text-secondary text-sm font-semibold">
            Средняя позиция Яндекс
          </h2>
          {isLoading ? (
            <div className="bg-surface-elevated mt-3 h-8 animate-pulse rounded" />
          ) : isError ? (
            <RetryBlock
              title="Не удалось загрузить показатели"
              onRetry={onRetry}
            />
          ) : (
            <MetricValue
              value={kpis?.yandexPosition?.metricValue}
              unit="место"
              fractionDigits={1}
            />
          )}
          {!isLoading && !isError && kpis?.yandexPosition?.recordedAt && (
            <p className="text-text-muted mt-2 text-xs">
              Обновлено: {formatDate(kpis.yandexPosition.recordedAt)}
            </p>
          )}
        </article>
        <article className={cardClass}>
          <h2 className="text-text-secondary text-sm font-semibold">
            Google и GEO
          </h2>
          {isLoading ? (
            <div className="mt-3 space-y-2">
              <div className="bg-surface-elevated h-5 animate-pulse rounded" />
              <div className="bg-surface-elevated h-5 animate-pulse rounded" />
            </div>
          ) : isError ? (
            <RetryBlock
              title="Не удалось загрузить показатели"
              onRetry={onRetry}
            />
          ) : (
            <div className="text-text-primary mt-2 space-y-1 text-sm">
              <p>
                Google —{" "}
                {formatNumber(
                  kpis?.googleGeo.googlePosition?.metricValue,
                  1,
                ) ?? <span className="text-text-muted">Нет данных</span>}
                {kpis?.googleGeo.googlePosition && (
                  <span className="text-text-secondary ml-1 text-xs">
                    место
                  </span>
                )}
              </p>
              <p>
                GEO —{" "}
                {formatNumber(
                  kpis?.googleGeo.geoVisibility?.metricValue,
                  1,
                ) ?? <span className="text-text-muted">Нет данных</span>}
                {kpis?.googleGeo.geoVisibility && (
                  <span className="text-text-secondary ml-1 text-xs">
                    из 100
                  </span>
                )}
              </p>
            </div>
          )}
          {!isLoading &&
            !isError &&
            !kpis?.googleGeo.googlePosition &&
            !kpis?.googleGeo.geoVisibility && (
              <p className="text-text-muted mt-1 text-xs">
                Добавьте данные в пульте
              </p>
            )}
        </article>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className={cardClass}>
          <h2 className="text-text-primary mb-4 text-base font-bold">
            Динамика визитов и заявок
          </h2>
          {isLoading ? (
            <div
              aria-label="Загружаем динамику"
              className="bg-surface-elevated h-56 animate-pulse rounded-[var(--radius-elevated)]"
            />
          ) : isError ? (
            <RetryBlock
              title="Не удалось загрузить динамику"
              onRetry={onRetry}
            />
          ) : data ? (
            <MetricChart
              data={data}
              workspaceId={workspaceId}
              canEdit={canEdit}
            />
          ) : null}
        </section>

        <section className={cardClass}>
          <h2 className="text-text-primary mb-4 text-base font-bold">
            Позиции и видимость
          </h2>
          {isLoading ? (
            <div className="space-y-3" aria-label="Загружаем позиции">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="bg-surface-elevated h-20 animate-pulse rounded-[var(--radius-elevated)]"
                />
              ))}
            </div>
          ) : isError ? (
            <RetryBlock
              title="Не удалось загрузить позиции"
              onRetry={onRetry}
            />
          ) : !hasPositions ? (
            <div className="bg-surface-elevated text-text-secondary rounded-[var(--radius-elevated)] p-4 text-sm">
              Нет данных о позициях. Добавьте Яндекс, Google или GEO в пульте
              ввода.
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-text-muted hidden grid-cols-[.8fr_1.3fr_.7fr_1.3fr] gap-3 px-3 pb-2 text-xs font-semibold md:grid">
                <span>Система</span>
                <span>Показатель</span>
                <span>Значение</span>
                <span>Обновлено</span>
              </div>
              {positions.map((position) => {
                const system =
                  position.key === "yandex_position"
                    ? "Яндекс"
                    : position.key === "google_position"
                      ? "Google"
                      : "GEO";
                const label =
                  position.key === "yandex_position"
                    ? "Средняя позиция"
                    : position.key === "google_position"
                      ? "Средняя позиция"
                      : "Индекс цитирования";
                const unit =
                  position.key === "geo_visibility" ? "из 100" : "место";
                return (
                  <article
                    key={position.key}
                    className="border-border-hairline bg-surface-elevated grid grid-cols-2 gap-x-3 gap-y-1 rounded-[var(--radius-elevated)] border p-3 text-sm md:grid-cols-[.8fr_1.3fr_.7fr_1.3fr]"
                  >
                    <span className="text-text-muted text-xs md:hidden">
                      Система
                    </span>
                    <span className="text-text-primary font-semibold">
                      {system}
                    </span>
                    <span className="text-text-muted text-xs md:hidden">
                      Показатель
                    </span>
                    <span className="text-text-secondary">{label}</span>
                    <span className="text-text-muted text-xs md:hidden">
                      Значение
                    </span>
                    <span className="text-text-primary font-bold tabular-nums">
                      {formatNumber(position.value, 1) ?? "Нет данных"}{" "}
                      {position.value !== null && (
                        <span className="text-text-secondary text-xs font-normal">
                          {unit}
                        </span>
                      )}
                    </span>
                    <span className="text-text-muted text-xs md:hidden">
                      Обновлено
                    </span>
                    <span className="text-text-muted col-span-2 text-xs md:col-span-1">
                      Обновлено:{" "}
                      {formatDate(position.recordedAt) ?? "Нет данных"}
                    </span>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
      {!isLoading && !isError && data && latestUpdate(data) && (
        <p className="text-text-muted text-right text-xs">
          Последнее обновление: {latestUpdate(data)}
        </p>
      )}
    </section>
  );
}
