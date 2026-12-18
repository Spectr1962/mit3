import { NextResponse } from "next/server";
import { db } from "~/server/db";
import { writeLog } from "~/core/observability/logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = performance.now();

  try {
    await db.$queryRaw`SELECT 1`;
    const latencyMs = Math.round(performance.now() - startedAt);
    const status = latencyMs > 200 ? "degraded" : "ok";

    writeLog(status === "degraded" ? "warn" : "info", "Database health probe", {
      latencyMs,
      status,
    });

    return NextResponse.json(
      { status, database: "up", latencyMs },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    writeLog("fatal", "Database health probe failed", {
      error: error instanceof Error ? error.message : "unknown",
    });

    return NextResponse.json(
      { status: "down", database: "down", latencyMs: null },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
