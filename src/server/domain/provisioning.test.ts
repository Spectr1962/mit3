import test from "node:test";
import assert from "node:assert/strict";
import { calculateNpdLimitStatus } from "./provisioning";
import { chunkTextForRag, QUEUE_BULKHEAD_POLICIES, QUEUE_NAMES } from "../workers/queues";

test("1. Контроль годового лимита Самозанятого (НПД 2.4 млн руб) и порога 80%", () => {
  const underThreshold = calculateNpdLimitStatus(1_500_000, 100_000);
  assert.equal(underThreshold.newTotalRub, 1_600_000);
  assert.equal(underThreshold.isWarningReached, false);
  assert.equal(underThreshold.isLimitExceeded, false);

  const hitThreshold = calculateNpdLimitStatus(1_850_000, 100_000);
  assert.equal(hitThreshold.newTotalRub, 1_950_000);
  assert.equal(hitThreshold.isWarningReached, true);
  assert.equal(hitThreshold.isLimitExceeded, false);
  assert.equal(hitThreshold.remainingRub, 450_000);

  const exceeded = calculateNpdLimitStatus(2_350_000, 100_000);
  assert.equal(exceeded.isLimitExceeded, true);
  assert.equal(exceeded.remainingRub, 0);
});

test("2. Изоляция пулов очередей Bulkhead (Fast-Lane vs Heavy-Batch)", () => {
  const fastProv = QUEUE_BULKHEAD_POLICIES[QUEUE_NAMES.FAST_PROVISIONING];
  const heavyRag = QUEUE_BULKHEAD_POLICIES[QUEUE_NAMES.HEAVY_RAG_INGEST];

  assert.equal(fastProv.lane, "FAST_LANE");
  assert.equal(heavyRag.lane, "HEAVY_BATCH");
  assert.equal(heavyRag.teamConcurrency, 1);
});

test("3. Нарезка текста PDF на чанки с перекрытием для pgvector RAG", () => {
  const sampleText = "A".repeat(2500);
  const chunks = chunkTextForRag(sampleText, 1200, 200);

  assert.equal(chunks.length, 3);
  assert.equal(chunks[0]?.length, 1200);
  assert.equal(chunks[1]?.length, 1200);
  assert.equal(chunks[2]?.length, 500);
});
