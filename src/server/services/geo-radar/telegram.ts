export type GeoRadarAlertSource = "GEO_RADAR" | "CONSTRUCTOR";

export interface FounderTelegramAlert {
  source: GeoRadarAlertSource;
  reference: string;
}

export async function sendFounderTelegramAlert(
  alert: FounderTelegramAlert,
  fetcher: typeof fetch = globalThis.fetch,
): Promise<void> {
  const botToken = process.env.BOT_TOKEN?.trim();
  const chatId = process.env.FOUNDER_TELEGRAM_CHAT_ID?.trim();
  if (!botToken)
    throw new Error("Missing required environment variable: BOT_TOKEN");
  if (!chatId)
    throw new Error(
      "Missing required environment variable: FOUNDER_TELEGRAM_CHAT_ID",
    );
  if (alert.source !== "GEO_RADAR" && alert.source !== "CONSTRUCTOR") {
    throw new Error("Unsupported Telegram alert source");
  }
  if (!/^[A-Za-z0-9_-]{16}$/.test(alert.reference)) {
    throw new Error(
      "Telegram alert reference must be an opaque 16-character identifier",
    );
  }

  const sourceLabel =
    alert.source === "GEO_RADAR" ? "GEO-Радар" : "Конструктор";
  const text = `Новый лид (${sourceLabel}). Ссылка-идентификатор: ${alert.reference}`;
  let response: Response;
  try {
    response = await fetcher(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      },
    );
  } catch {
    throw new Error("Telegram network request failed");
  }

  let parsedResult: unknown;
  try {
    parsedResult = await response.json();
  } catch {
    throw new Error("Telegram API returned an invalid response");
  }

  if (typeof parsedResult !== "object" || parsedResult === null) {
    throw new Error("Telegram API returned an invalid response");
  }
  const result = parsedResult as { ok?: boolean; description?: string };
  if (!response.ok || result.ok !== true) {
    throw new Error(
      `Telegram API request failed${result.description ? `: ${result.description}` : ""}`,
    );
  }
}
