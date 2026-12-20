import assert from "node:assert/strict";
import test from "node:test";
import { sendFounderTelegramAlert } from "./telegram";

const originalBotToken = process.env.BOT_TOKEN;
const originalFounderChatId = process.env.FOUNDER_TELEGRAM_CHAT_ID;

test("sends a generic alert with only source and an opaque reference", async () => {
  process.env.BOT_TOKEN = "test-token";
  process.env.FOUNDER_TELEGRAM_CHAT_ID = "123456";
  let requestBody: Record<string, unknown> | undefined;

  await sendFounderTelegramAlert(
    { source: "GEO_RADAR", reference: "AbCdEf0123456789" },
    async (_url, init) => {
      requestBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
      return Response.json({ ok: true });
    },
  );

  assert.deepEqual(requestBody, {
    chat_id: "123456",
    text: "Новый лид (GEO-Радар). Ссылка-идентификатор: AbCdEf0123456789",
    disable_web_page_preview: true,
  });
  assert.equal(JSON.stringify(requestBody).includes("api.telegram.org"), false);
});

test("fails explicitly for missing configuration and Telegram delivery errors", async () => {
  process.env.BOT_TOKEN = "";
  process.env.FOUNDER_TELEGRAM_CHAT_ID = "123456";
  await assert.rejects(
    sendFounderTelegramAlert({
      source: "CONSTRUCTOR",
      reference: "AbCdEf0123456789",
    }),
    /BOT_TOKEN/,
  );

  process.env.BOT_TOKEN = "test-token";
  process.env.FOUNDER_TELEGRAM_CHAT_ID = "";
  await assert.rejects(
    sendFounderTelegramAlert({
      source: "CONSTRUCTOR",
      reference: "AbCdEf0123456789",
    }),
    /FOUNDER_TELEGRAM_CHAT_ID/,
  );
  process.env.FOUNDER_TELEGRAM_CHAT_ID = "123456";
  await assert.rejects(
    sendFounderTelegramAlert(
      { source: "CONSTRUCTOR", reference: "AbCdEf0123456789" },
      async () => {
        throw new Error("offline");
      },
    ),
    /network request failed/,
  );
  await assert.rejects(
    sendFounderTelegramAlert(
      { source: "CONSTRUCTOR", reference: "AbCdEf0123456789" },
      async () =>
        Response.json(
          { ok: false, description: "chat not found" },
          { status: 400 },
        ),
    ),
    /Telegram API request failed: chat not found/,
  );
});

test("rejects non-opaque alert references", async () => {
  process.env.BOT_TOKEN = "test-token";
  process.env.FOUNDER_TELEGRAM_CHAT_ID = "123456";
  await assert.rejects(
    sendFounderTelegramAlert(
      { source: "GEO_RADAR", reference: "lead@example.com" },
      async () => Response.json({ ok: true }),
    ),
    /opaque 16-character identifier/,
  );
});

test.after(() => {
  if (originalBotToken === undefined) delete process.env.BOT_TOKEN;
  else process.env.BOT_TOKEN = originalBotToken;
  if (originalFounderChatId === undefined)
    delete process.env.FOUNDER_TELEGRAM_CHAT_ID;
  else process.env.FOUNDER_TELEGRAM_CHAT_ID = originalFounderChatId;
});
