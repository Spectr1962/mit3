import { createHmac, randomUUID } from "node:crypto";

export type HubEventType =
  | "HEARTBEAT"
  | "NEW_LEAD"
  | "PAYMENT_PAID"
  | "BACKUP_OK"
  | "CRITICAL_ERROR";

export interface HubEvent {
  eventType: HubEventType;
  severity?: "info" | "warn" | "error" | "fatal";
  payload?: Record<string, unknown>;
}

export interface HubReporterConfig {
  baseUrl?: string;
  projectKey?: string;
  webhookSecret?: string;
}

export async function reportHubEvent(
  event: HubEvent,
  config: HubReporterConfig = {},
): Promise<void> {
  const baseUrl = config.baseUrl ?? process.env.HUB_BASE_URL;
  const projectKey = config.projectKey ?? process.env.HUB_PROJECT_KEY;
  const webhookSecret = config.webhookSecret ?? process.env.HUB_WEBHOOK_SECRET;
  if (!baseUrl || !projectKey || !webhookSecret) {
    throw new Error("Hub reporter configuration is incomplete");
  }

  const body = JSON.stringify({
    eventType: event.eventType,
    severity: event.severity ?? "info",
    payload: event.payload ?? {},
  });
  const timestamp = Date.now().toString();
  const nonce = randomUUID();
  const signature = createHmac("sha256", webhookSecret)
    .update(`${timestamp}.${nonce}.${body}`)
    .digest("hex");

  const response = await fetch(new URL("/api/hub/ingest", baseUrl), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-hub-project-key": projectKey,
      "x-hub-timestamp": timestamp,
      "x-hub-nonce": nonce,
      "x-hub-signature": signature,
    },
    body,
    signal: AbortSignal.timeout(4000),
  });

  if (!response.ok) {
    throw new Error(`Hub event rejected with HTTP ${response.status}`);
  }
}
