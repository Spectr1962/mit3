import { afterEach, describe, expect, it, vi } from "vitest";

const queryRaw = vi.hoisted(() => vi.fn());
vi.mock("../src/server/db", () => ({
  db: { $queryRaw: queryRaw },
}));

import { GET } from "../src/app/api/health/route";

describe("GET /api/health", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    queryRaw.mockReset();
  });

  it("returns ok when the database responds within 200 ms", async () => {
    queryRaw.mockResolvedValue(1);
    vi.spyOn(performance, "now").mockReturnValueOnce(0).mockReturnValueOnce(120);

    const response = await GET();
    expect(await response.json()).toMatchObject({ status: "ok", database: "up", latencyMs: 120 });
  });

  it("returns degraded when database latency exceeds 200 ms", async () => {
    queryRaw.mockResolvedValue(1);
    vi.spyOn(performance, "now").mockReturnValueOnce(0).mockReturnValueOnce(201);

    const response = await GET();
    expect(await response.json()).toMatchObject({ status: "degraded", latencyMs: 201 });
  });
});
