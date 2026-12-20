import { NextResponse } from "next/server";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();
  try {
    await db.$queryRaw`SELECT 1`;
    const openUrgentTickets = await db.actionQueueItem.count({
      where: { status: "OPEN", priority: 1 },
    });

    return NextResponse.json(
      {
        status: "healthy",
        dbLatencyMs: Date.now() - startedAt,
        openUrgentTickets,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        status: "unhealthy",
        error: err instanceof Error ? err.message : "Database unreachable",
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
