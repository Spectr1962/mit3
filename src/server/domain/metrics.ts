export const PILOT_METRIC_KEYS = [
  "visits",
  "applications",
  "yandex_position",
  "google_position",
  "geo_visibility",
] as const;

export type PilotMetricKey = (typeof PILOT_METRIC_KEYS)[number];

export interface MetricSnapshotRecord {
  metricKey: string;
  metricValue: number;
  recordedAt: Date;
}

export interface PilotDashboardMetrics {
  range: { from: Date; to: Date };
  kpis: {
    visits: MetricSnapshotRecord | null;
    applications: MetricSnapshotRecord | null;
    yandexPosition: MetricSnapshotRecord | null;
    googleGeo: {
      googlePosition: MetricSnapshotRecord | null;
      geoVisibility: MetricSnapshotRecord | null;
    };
  };
  series: Array<{
    date: string;
    visits: number | null;
    applications: number | null;
  }>;
  positions: Array<{
    key: "yandex_position" | "google_position" | "geo_visibility";
    value: number | null;
    recordedAt: Date | null;
  }>;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function buildPilotDashboardMetrics(
  snapshots: readonly MetricSnapshotRecord[],
  from: Date,
  to: Date,
): PilotDashboardMetrics {
  const latest = new Map<string, MetricSnapshotRecord>();
  const daily = new Map<
    string,
    { visits?: MetricSnapshotRecord; applications?: MetricSnapshotRecord }
  >();

  for (const snapshot of snapshots) {
    const existing = latest.get(snapshot.metricKey);
    if (!existing || snapshot.recordedAt > existing.recordedAt) {
      latest.set(snapshot.metricKey, snapshot);
    }

    if (snapshot.metricKey !== "visits" && snapshot.metricKey !== "applications") {
      continue;
    }

    const date = snapshot.recordedAt.toISOString().slice(0, 10);
    const point = daily.get(date) ?? {};
    const currentSnapshot = point[snapshot.metricKey];

    if (!currentSnapshot || snapshot.recordedAt > currentSnapshot.recordedAt) {
      point[snapshot.metricKey] = snapshot;
    }
    daily.set(date, point);
  }

  const firstDay = Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate());
  const lastDay = Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), to.getUTCDate());
  const series: PilotDashboardMetrics["series"] = [];
  for (let day = firstDay; day <= lastDay; day += DAY_MS) {
    const date = new Date(day).toISOString().slice(0, 10);
    const point = daily.get(date);
    series.push({
      date,
      visits: point?.visits?.metricValue ?? null,
      applications: point?.applications?.metricValue ?? null,
    });
  }

  const positionRow = (key: "yandex_position" | "google_position" | "geo_visibility") => {
    const snapshot = latest.get(key);
    return {
      key,
      value: snapshot?.metricValue ?? null,
      recordedAt: snapshot?.recordedAt ?? null,
    };
  };

  return {
    range: { from, to },
    kpis: {
      visits: latest.get("visits") ?? null,
      applications: latest.get("applications") ?? null,
      yandexPosition: latest.get("yandex_position") ?? null,
      googleGeo: {
        googlePosition: latest.get("google_position") ?? null,
        geoVisibility: latest.get("geo_visibility") ?? null,
      },
    },
    series,
    positions: [
      positionRow("yandex_position"),
      positionRow("google_position"),
      positionRow("geo_visibility"),
    ],
  };
}
