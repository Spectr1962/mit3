export const QUEUE_NAMES = {
  FAST_PROVISIONING: "fast:workspace-provisioning",
  FAST_TELEGRAM_ALERT: "fast:telegram-founder-alert",
  HEAVY_RAG_INGEST: "heavy:rag-pdf-vectorize",
  HEAVY_SEO_DRIP_FEED: "heavy:seo-drip-feed-publish",
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

export interface QueueBulkheadConfig {
  name: QueueName;
  lane: "FAST_LANE" | "HEAVY_BATCH";
  teamSize: number;
  teamConcurrency: number;
  retryLimit: number;
  retryDelaySeconds: number;
  expireInSeconds: number;
}

export const QUEUE_BULKHEAD_POLICIES: Record<QueueName, QueueBulkheadConfig> = {
  [QUEUE_NAMES.FAST_PROVISIONING]: {
    name: QUEUE_NAMES.FAST_PROVISIONING,
    lane: "FAST_LANE",
    teamSize: 3,
    teamConcurrency: 2,
    retryLimit: 3,
    retryDelaySeconds: 10,
    expireInSeconds: 60,
  },
  [QUEUE_NAMES.FAST_TELEGRAM_ALERT]: {
    name: QUEUE_NAMES.FAST_TELEGRAM_ALERT,
    lane: "FAST_LANE",
    teamSize: 2,
    teamConcurrency: 2,
    retryLimit: 5,
    retryDelaySeconds: 15,
    expireInSeconds: 30,
  },
  [QUEUE_NAMES.HEAVY_RAG_INGEST]: {
    name: QUEUE_NAMES.HEAVY_RAG_INGEST,
    lane: "HEAVY_BATCH",
    teamSize: 1,
    teamConcurrency: 1,
    retryLimit: 2,
    retryDelaySeconds: 60,
    expireInSeconds: 600,
  },
  [QUEUE_NAMES.HEAVY_SEO_DRIP_FEED]: {
    name: QUEUE_NAMES.HEAVY_SEO_DRIP_FEED,
    lane: "HEAVY_BATCH",
    teamSize: 1,
    teamConcurrency: 1,
    retryLimit: 2,
    retryDelaySeconds: 120,
    expireInSeconds: 300,
  },
};

export interface FastProvisioningJobPayload {
  invoiceId: string;
  triggeredBy: "webhook" | "manual_cp_retry";
}

export interface FastTelegramAlertJobPayload {
  severity: "INFO" | "HOT_LEAD" | "SOS";
  title: string;
  markdownBody: string;
}

export interface HeavyRagIngestJobPayload {
  workspaceId: string;
  sourceId: string;
  s3Key: string;
}

export interface HeavySeoDripFeedJobPayload {
  batchSize: number;
}

export function chunkTextForRag(rawText: string, maxChars = 1200, overlapChars = 200): string[] {
  const cleaned = rawText.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const chunks: string[] = [];
  let start = 0;

  while (start < cleaned.length) {
    const end = Math.min(cleaned.length, start + maxChars);
    chunks.push(cleaned.slice(start, end).trim());
    if (end >= cleaned.length) break;
    start = end - overlapChars;
  }

  return chunks;
}
