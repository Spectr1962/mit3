import { NextResponse, type NextRequest } from "next/server";
import { db } from "~/server/db";
import {
  CANONICAL_ORIGIN,
  evaluateComplianceAndQuality,
  evaluateDripFeedGate,
  decideIndexNowRetry,
  getNicheSolutionPath,
  isIndexNowRetryDue,
  isValidIndexNowKey,
} from "~/server/domain/seo-geo";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authorizationSecret = request.headers.get("authorization");
  if (!cronSecret || !cronSecret.trim()) {
    return NextResponse.json(
      { ok: false, publishedCount: 0, reason: "CRON_SECRET_MISSING" },
      { status: 503 },
    );
  }
  if (authorizationSecret !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { ok: false, publishedCount: 0, reason: "CRON_SECRET_INVALID" },
      { status: 401 },
    );
  }

  const setting = await db.systemSetting.findUnique({
    where: { key: "enable_drip_feed_cron" },
  });
  const gate = evaluateDripFeedGate({
    valueJson: setting?.valueJson,
    authorizationSecret,
    cronSecret,
  });
  if (!gate.passed) {
    const status =
      gate.reason === "CRON_SECRET_MISSING"
        ? 503
        : gate.reason === "CRON_SECRET_INVALID"
          ? 401
          : 200;
    return NextResponse.json(
      { ok: false, publishedCount: 0, reason: gate.reason },
      { status },
    );
  }

  const now = new Date();
  const candidates = await db.nicheSolutionPage.findMany({
    where: { dripStatus: "QUEUED" },
    orderBy: [{ rolloutBatch: "asc" }, { id: "asc" }],
    take: 15,
    select: {
      id: true,
      fullSlug: true,
      h1Title: true,
      directAnswerBox: true,
      faqJson: true,
      industry: { select: { macroSector: { select: { uid: true } } } },
      bundle: { select: { slug: true, status: true } },
    },
  });

  const publishedUrls: string[] = [];
  const held: string[] = [];

  for (const candidate of candidates) {
    const nichePath = getNicheSolutionPath(candidate.fullSlug);
    const verdict =
      candidate.bundle.status === "ACTIVE" && nichePath
        ? evaluateComplianceAndQuality({
            macroSectorUid: candidate.industry.macroSector.uid,
            h1Title: candidate.h1Title,
            directAnswerBox: candidate.directAnswerBox,
            faqList: candidate.faqJson,
          })
        : {
            passed: false,
            targetStatus: "GUARDRAIL_HOLD" as const,
            reasons: [
              ...(candidate.bundle.status !== "ACTIVE"
                ? ["BUNDLE_NOT_ACTIVE"]
                : []),
              ...(!nichePath ? ["INVALID_PUBLIC_SLUG"] : []),
            ],
          };

    if (!verdict.passed) {
      const heldResult = await db.nicheSolutionPage.updateMany({
        where: { id: candidate.id, dripStatus: "QUEUED" },
        data: {
          dripStatus: "GUARDRAIL_HOLD",
          guardrailReason: verdict.reasons.join(","),
          publishedAt: null,
        },
      });
      if (heldResult.count === 1) held.push(candidate.fullSlug);
      continue;
    }

    const publishedResult = await db.nicheSolutionPage.updateMany({
      where: { id: candidate.id, dripStatus: "QUEUED" },
      data: {
        dripStatus: "PUBLISHED",
        guardrailReason: null,
        publishedAt: now,
      },
    });
    if (publishedResult.count !== 1) continue;

    const canonicalPageUrl = `${CANONICAL_ORIGIN}${nichePath}`;
    if (!publishedUrls.includes(canonicalPageUrl))
      publishedUrls.push(canonicalPageUrl);
  }

  if (gate.nextRunAt) {
    await db.systemSetting.update({
      where: { key: "enable_drip_feed_cron" },
      data: {
        valueJson: {
          enabled: true,
          nextRunAt: gate.nextRunAt.toISOString(),
          intervalMinutes:
            typeof (setting?.valueJson as { intervalMinutes?: unknown })
              ?.intervalMinutes === "number"
              ? (setting?.valueJson as { intervalMinutes: number })
                  .intervalMinutes
              : 1440,
        },
      },
    });
  }

  const indexNowKey = process.env.INDEXNOW_KEY;
  const indexNowResults: Array<{
    url: string;
    status: "SUBMITTED" | "FAILED";
  }> = [];
  if (isValidIndexNowKey(indexNowKey)) {
    for (const url of publishedUrls) {
      const previous = await db.webhookEventLog.findUnique({
        where: {
          provider_externalEventId: {
            provider: "indexnow",
            externalEventId: url,
          },
        },
        select: { payloadJson: true },
      });
      const result = await submitIndexNow(url, indexNowKey);
      indexNowResults.push({ url, status: result.ok ? "SUBMITTED" : "FAILED" });
      await recordIndexNowResult(
        url,
        result,
        decideIndexNowRetry(previous?.payloadJson, result, now),
      );
    }

    const failedLogs = await db.webhookEventLog.findMany({
      where: { provider: "indexnow", status: "FAILED" },
      orderBy: { createdAt: "asc" },
      take: 100,
      select: { externalEventId: true, payloadJson: true },
    });
    const dueRetries = failedLogs
      .filter(
        (log) =>
          !publishedUrls.includes(log.externalEventId) &&
          isIndexNowRetryDue(log.payloadJson, now),
      )
      .slice(0, 15);
    for (const log of dueRetries) {
      const retry = await submitIndexNow(log.externalEventId, indexNowKey);
      indexNowResults.push({
        url: log.externalEventId,
        status: retry.ok ? "SUBMITTED" : "FAILED",
      });
      await recordIndexNowResult(
        log.externalEventId,
        retry,
        decideIndexNowRetry(log.payloadJson, retry, now),
      );
    }
  } else {
    for (const url of publishedUrls) {
      indexNowResults.push({ url, status: "FAILED" });
      const previous = await db.webhookEventLog.findUnique({
        where: {
          provider_externalEventId: {
            provider: "indexnow",
            externalEventId: url,
          },
        },
        select: { payloadJson: true },
      });
      const result = {
        ok: false,
        error: "INDEXNOW_KEY_MISSING_OR_INVALID",
      };
      await recordIndexNowResult(
        url,
        result,
        decideIndexNowRetry(previous?.payloadJson, result, now),
      );
    }
  }

  return NextResponse.json({
    ok: true,
    publishedCount: publishedUrls.length,
    heldCount: held.length,
    slugs: publishedUrls,
    held,
    indexNowResults,
  });
}

async function submitIndexNow(
  url: string,
  key: string,
): Promise<{ ok: boolean; error?: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4_000);
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "mit3.ru",
        key,
        keyLocation: `${CANONICAL_ORIGIN}/${key}.txt`,
        urlList: [url],
      }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (response.ok) return { ok: true };
    return { ok: false, error: `HTTP_${response.status}` };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.name : "NETWORK_ERROR",
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function recordIndexNowResult(
  url: string,
  result: { ok: boolean; error?: string },
  retry: {
    attemptCount: number;
    nextRetryAt: string | null;
    terminal: boolean;
  },
) {
  await db.webhookEventLog.upsert({
    where: {
      provider_externalEventId: { provider: "indexnow", externalEventId: url },
    },
    create: {
      provider: "indexnow",
      externalEventId: url,
      eventType: "URL_SUBMISSION",
      payloadJson: {
        url,
        attemptCount: retry.attemptCount,
        nextRetryAt: retry.nextRetryAt,
        terminal: retry.terminal,
        status: result.ok ? "SUBMITTED" : "FAILED",
      },
      status: result.ok ? "PROCESSED" : "FAILED",
      errorMessage: result.error,
    },
    update: {
      eventType: "URL_SUBMISSION",
      payloadJson: {
        url,
        attemptCount: retry.attemptCount,
        nextRetryAt: retry.nextRetryAt,
        terminal: retry.terminal,
        status: result.ok ? "SUBMITTED" : "FAILED",
      },
      status: result.ok ? "PROCESSED" : "FAILED",
      errorMessage: result.error,
    },
  });
}
