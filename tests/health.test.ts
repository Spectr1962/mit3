import { afterEach, describe, expect, it, vi } from "vitest";

const dbMocks = vi.hoisted(() => ({
  queryRaw: vi.fn(),
  urgentTicketCount: vi.fn(),
}));

vi.mock("../src/server/db", () => ({
  db: {
    $queryRaw: dbMocks.queryRaw,
    actionQueueItem: { count: dbMocks.urgentTicketCount },
  },
}));

import { GET } from "../src/app/api/health/route";

describe("GET /api/health", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    dbMocks.queryRaw.mockReset();
    dbMocks.urgentTicketCount.mockReset();
  });

  it("returns the healthy HTTP and body contract when database checks succeed", async () => {
    dbMocks.queryRaw.mockResolvedValue(1);
    dbMocks.urgentTicketCount.mockResolvedValue(3);
    vi.spyOn(Date, "now").mockReturnValueOnce(1000).mockReturnValueOnce(1120);

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(body).toEqual({
      status: "healthy",
      dbLatencyMs: 120,
      openUrgentTickets: 3,
      timestamp: expect.any(String),
    });
    expect(new Date(body.timestamp).toISOString()).toBe(body.timestamp);
    expect(dbMocks.queryRaw).toHaveBeenCalledOnce();
    expect(dbMocks.urgentTicketCount).toHaveBeenCalledWith({
      where: { status: "OPEN", priority: 1 },
    });
  });

  it("returns the unhealthy HTTP and body contract when a database check fails", async () => {
    dbMocks.queryRaw.mockResolvedValue(1);
    dbMocks.urgentTicketCount.mockRejectedValue(new Error("count unavailable"));

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(body).toEqual({
      status: "unhealthy",
      error: "count unavailable",
      timestamp: expect.any(String),
    });
    expect(new Date(body.timestamp).toISOString()).toBe(body.timestamp);
    expect(dbMocks.queryRaw).toHaveBeenCalledOnce();
    expect(dbMocks.urgentTicketCount).toHaveBeenCalledWith({
      where: { status: "OPEN", priority: 1 },
    });
  });
});
