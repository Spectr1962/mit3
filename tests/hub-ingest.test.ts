import { createHash, createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  findProject: vi.fn(),
  findEvent: vi.fn(),
  createEvent: vi.fn(),
  updateProject: vi.fn(),
  transaction: vi.fn(),
}));

vi.mock("../src/server/db", () => ({
  db: {
    satelliteProject: {
      findUnique: mocks.findProject,
      update: mocks.updateProject,
    },
    satelliteEventLog: {
      findFirst: mocks.findEvent,
      create: mocks.createEvent,
    },
    $transaction: mocks.transaction,
  },
}));

import { POST } from "../src/app/api/hub/ingest/route";

const apiKey = "test-api-key";
const secret = "test-webhook-secret";
const project = {
  id: "project-1",
  slug: "test-project",
  isActive: true,
  webhookSecret: secret,
  lastHeartbeatAt: null,
  healthStatus: "DOWN",
  dbLatencyMs: null,
  currentReleaseSha: null,
};

function makeRequest(nonce: string, signatureOverride?: string) {
  const timestamp = Date.now().toString();
  const body = JSON.stringify({
    eventType: "HEARTBEAT",
    severity: "info",
    payload: { status: "ONLINE", dbLatencyMs: 20 },
  });
  const signature = createHmac("sha256", secret)
    .update(`${timestamp}.${nonce}.${body}`)
    .digest("hex");

  return new NextRequest("http://localhost/api/hub/ingest", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-hub-project-key": apiKey,
      "x-hub-timestamp": timestamp,
      "x-hub-nonce": nonce,
      "x-hub-signature": signatureOverride ?? signature,
    },
    body,
  });
}

describe("POST /api/hub/ingest", () => {
  const seenNonces = new Set<string>();

  beforeEach(() => {
    seenNonces.clear();
    mocks.findProject.mockResolvedValue(project);
    mocks.findEvent.mockImplementation(({ where }: { where: { nonce: string } }) =>
      Promise.resolve(seenNonces.has(where.nonce) ? { id: "event-1" } : null),
    );
    mocks.createEvent.mockImplementation(({ data }: { data: { nonce: string } }) => {
      seenNonces.add(data.nonce);
      return Promise.resolve({ id: "event-1" });
    });
    mocks.updateProject.mockResolvedValue(project);
    mocks.transaction.mockImplementation((operations: Promise<unknown>[]) => Promise.all(operations));
  });

  afterEach(() => vi.clearAllMocks());

  it("accepts a valid HMAC-SHA256 signed event", async () => {
    const response = await POST(makeRequest("nonce-valid"));
    expect(response.status).toBe(202);
    expect(mocks.createEvent).toHaveBeenCalledOnce();
  });

  it("rejects an invalid HMAC signature with 401", async () => {
    const response = await POST(makeRequest("nonce-invalid", "00".repeat(32)));
    expect(response.status).toBe(401);
    expect(mocks.createEvent).not.toHaveBeenCalled();
  });

  it("rejects a repeated nonce", async () => {
    const first = await POST(makeRequest("nonce-replay"));
    const second = await POST(makeRequest("nonce-replay"));
    expect(first.status).toBe(202);
    expect(second.status).toBe(409);
  });

  it("looks up the project by a SHA-256 hash of the API key", async () => {
    await POST(makeRequest("nonce-hash"));
    expect(mocks.findProject).toHaveBeenCalledWith({
      where: { apiKeyHash: createHash("sha256").update(apiKey).digest("hex") },
    });
  });
});
