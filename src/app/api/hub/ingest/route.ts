import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "~/server/db";
import { writeLog } from "~/core/observability/logger";
import type { Prisma } from "../../../../../generated/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const eventSchema = z.object({
  eventType: z.enum([
    "HEARTBEAT",
    "NEW_LEAD",
    "PAYMENT_PAID",
    "BACKUP_OK",
    "CRITICAL_ERROR",
    "SLA_BREACH",
  ]),
  severity: z.enum(["info", "warn", "error", "fatal"]).default("info"),
  payload: z.record(z.unknown()).default({}),
});

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(projectId: string) {
  const now = Date.now();
  const bucket = rateBuckets.get(projectId);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(projectId, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 60;
}

function safeEqualHex(expected: string, actual: string) {
  const expectedBuffer = Buffer.from(expected, "hex");
  const actualBuffer = Buffer.from(actual, "hex");
  return (
    expectedBuffer.length === actualBuffer.length &&
    crypto.timingSafeEqual(expectedBuffer, actualBuffer)
  );
}

export async function POST(request: NextRequest) {
  const apiKey = request.headers.get("x-hub-project-key");
  const signature = request.headers.get("x-hub-signature");
  const timestamp = request.headers.get("x-hub-timestamp");
  const nonce = request.headers.get("x-hub-nonce");

  if (!apiKey || !signature || !timestamp || !nonce) {
    return NextResponse.json({ error: "Missing authentication headers" }, { status: 401 });
  }

  const timestampMs = Number(timestamp);
  if (!Number.isSafeInteger(timestampMs) || Math.abs(Date.now() - timestampMs) > 5 * 60_000) {
    return NextResponse.json({ error: "Timestamp outside allowed window" }, { status: 401 });
  }

  const apiKeyHash = crypto.createHash("sha256").update(apiKey).digest("hex");
  const project = await db.satelliteProject.findUnique({
    where: { apiKeyHash },
  });

  if (!project?.isActive) {
    return NextResponse.json({ error: "Unknown or inactive project" }, { status: 401 });
  }

  if (isRateLimited(project.id)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const rawBody = await request.text();
  if (rawBody.length > 1_000_000) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  const signedPayload = `${timestamp}.${nonce}.${rawBody}`;
  const expectedSignature = crypto
    .createHmac("sha256", project.webhookSecret)
    .update(signedPayload)
    .digest("hex");

  if (!safeEqualHex(expectedSignature, signature.toLowerCase())) {
    writeLog("error", "Hub ingest signature rejected", { projectSlug: project.slug });
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const replay = await db.satelliteEventLog.findFirst({
    where: { projectId: project.id, nonce },
  });
  if (replay) {
    return NextResponse.json({ error: "Replay detected" }, { status: 409 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = eventSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid event" }, { status: 400 });
  }

  const { eventType, severity, payload } = parsed.data;
  const heartbeat = eventType === "HEARTBEAT";
  const healthStatus =
    typeof payload.status === "string" && ["ONLINE", "DEGRADED", "DOWN"].includes(payload.status)
      ? payload.status
      : eventType === "CRITICAL_ERROR"
        ? "DOWN"
        : eventType === "SLA_BREACH"
          ? "DEGRADED"
          : "ONLINE";
  const dbLatencyMs =
    typeof payload.dbLatencyMs === "number" && Number.isFinite(payload.dbLatencyMs)
      ? Math.max(0, Math.round(payload.dbLatencyMs))
      : null;

  try {
    await db.$transaction([
      db.satelliteEventLog.create({
        data: {
          projectId: project.id,
          eventType,
          severity,
          payloadJson: payload as Prisma.InputJsonObject,
          nonce,
        },
      }),
      db.satelliteProject.update({
        where: { id: project.id },
        data: {
          lastHeartbeatAt: heartbeat ? new Date(timestampMs) : project.lastHeartbeatAt,
          healthStatus: heartbeat
            ? (healthStatus as "ONLINE" | "DEGRADED" | "DOWN")
            : eventType === "CRITICAL_ERROR"
              ? "DOWN"
              : eventType === "SLA_BREACH"
                ? "DEGRADED"
                : project.healthStatus,
          dbLatencyMs: heartbeat ? dbLatencyMs : project.dbLatencyMs,
          currentReleaseSha:
            typeof payload.releaseSha === "string"
              ? payload.releaseSha.slice(0, 128)
              : project.currentReleaseSha,
        },
      }),
    ]);
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json({ error: "Replay detected" }, { status: 409 });
    }
    throw error;
  }

  if (severity === "error" || severity === "fatal" || eventType === "CRITICAL_ERROR") {
    writeLog(severity === "fatal" ? "fatal" : "error", "Satellite critical event", {
      projectSlug: project.slug,
      eventType,
    });
  }

  return NextResponse.json({ accepted: true }, { status: 202 });
}
