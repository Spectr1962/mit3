type LogLevel = "info" | "warn" | "error" | "fatal";

const sensitiveKeys = new Set([
  "password",
  "token",
  "secret",
  "phone",
  "email",
  "authorization",
  "cookie",
]);

function redact(value: unknown, seen = new WeakSet<object>()): unknown {
  if (Array.isArray(value)) return value.map((item) => redact(item, seen));
  if (value && typeof value === "object") {
    if (seen.has(value)) return "[CIRCULAR]";
    seen.add(value);
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        sensitiveKeys.has(key.toLowerCase()) ? "[REDACTED]" : redact(item, seen),
      ]),
    );
  }
  return value;
}

export function writeLog(level: LogLevel, message: string, fields: Record<string, unknown> = {}) {
  const record = {
    timestamp: new Date().toISOString(),
    level,
    message,
    service: "mit3-hub",
    ...redact(fields) as Record<string, unknown>,
  };

  const line = JSON.stringify(record);
  if (level === "error" || level === "fatal") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }

  if ((level === "error" || level === "fatal") && process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_ALERT_CHAT_ID) {
    void fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_ALERT_CHAT_ID,
        text: `[${level.toUpperCase()}] ${message}`,
      }),
    }).catch(() => undefined);
  }
}
