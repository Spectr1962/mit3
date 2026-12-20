import test from "node:test";
import assert from "node:assert/strict";
import {
  MetricSnapshotSeriesInputSchema,
  UpsertMetricSnapshotInputSchema,
} from "../api/schemas";
import { buildPilotDashboardMetrics } from "./metrics";

const workspaceId = "clxxxxxxxxxxxxxxxxxxxxxxxxx";

test("manual metric contract accepts pilot and backward-compatible keys without client source tags", () => {
  const parsed = UpsertMetricSnapshotInputSchema.parse({
    workspaceId,
    metricKey: "geo_index",
    metricValue: 100,
    sourceTag: "n8n_webhook",
  });

  assert.equal(parsed.metricKey, "geo_index");
  assert.equal("sourceTag" in parsed, false);
});

test("manual metric contract rejects negative values and invalid position or GEO ranges", () => {
  for (const input of [
    { metricKey: "visits", metricValue: -1 },
    { metricKey: "yandex_position", metricValue: 0 },
    { metricKey: "google_position", metricValue: 101 },
    { metricKey: "geo_visibility", metricValue: 101 },
  ]) {
    assert.equal(
      UpsertMetricSnapshotInputSchema.safeParse({ workspaceId, ...input }).success,
      false,
    );
  }
});

test("manual metric contract rejects timestamps more than five minutes ahead", () => {
  const recordedAt = new Date(Date.now() + 6 * 60 * 1000);
  assert.equal(
    UpsertMetricSnapshotInputSchema.safeParse({
      workspaceId,
      metricKey: "visits",
      metricValue: 1,
      recordedAt,
    }).success,
    false,
  );
});

test("metric series contract limits range and requires ordered dates", () => {
  const now = new Date();
  assert.equal(
    MetricSnapshotSeriesInputSchema.safeParse({
      workspaceId,
      metricKeys: ["visits"],
      from: new Date(now.getTime() - 91 * 24 * 60 * 60 * 1000),
      to: now,
    }).success,
    false,
  );
  assert.equal(
    MetricSnapshotSeriesInputSchema.safeParse({
      workspaceId,
      metricKeys: ["visits"],
      from: now,
      to: new Date(now.getTime() - 1000),
    }).success,
    false,
  );
});

test("dashboard metrics select latest values, latest daily observations, and preserve empty values", () => {
  const snapshots = [
    { metricKey: "visits", metricValue: 100, recordedAt: new Date("2026-12-19T10:00:00Z") },
    { metricKey: "visits", metricValue: 120, recordedAt: new Date("2026-12-19T12:00:00Z") },
    { metricKey: "visits", metricValue: 150, recordedAt: new Date("2026-12-20T10:00:00Z") },
    { metricKey: "applications", metricValue: 8, recordedAt: new Date("2026-12-19T11:00:00Z") },
    { metricKey: "yandex_position", metricValue: 4, recordedAt: new Date("2026-12-19T11:00:00Z") },
    { metricKey: "google_position", metricValue: 7, recordedAt: new Date("2026-12-19T11:00:00Z") },
    { metricKey: "geo_visibility", metricValue: 63, recordedAt: new Date("2026-12-19T11:00:00Z") },
  ];

  const result = buildPilotDashboardMetrics(
    snapshots,
    new Date("2026-12-19T00:00:00Z"),
    new Date("2026-12-20T23:59:59Z"),
  );

  assert.equal(result.kpis.visits?.metricValue, 150);
  assert.equal(result.kpis.applications?.metricValue, 8);
  assert.equal(result.kpis.googleGeo.googlePosition?.metricValue, 7);
  assert.equal(result.kpis.googleGeo.geoVisibility?.metricValue, 63);
  assert.deepEqual(result.series, [
    { date: "2026-12-19", visits: 120, applications: 8 },
    { date: "2026-12-20", visits: 150, applications: null },
  ]);
  assert.deepEqual(result.positions.map(({ key, value }) => ({ key, value })), [
    { key: "yandex_position", value: 4 },
    { key: "google_position", value: 7 },
    { key: "geo_visibility", value: 63 },
  ]);
});
