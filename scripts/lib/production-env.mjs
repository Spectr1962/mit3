import { readFileSync } from "node:fs";

export const REQUIRED_PRODUCTION_VARIABLES = [
  "DATABASE_URL",
  "AUTH_SECRET",
  "AUTH_DISCORD_ID",
  "AUTH_DISCORD_SECRET",
  "CP_SESSION_SECRET",
  "OWNER_TELEGRAM_ID",
  "OWNER_EMAIL",
  "BOT_TOKEN",
  "FOUNDER_TELEGRAM_CHAT_ID",
  "CRON_SECRET",
  "PAYMENT_WEBHOOK_SECRET",
];

const REQUIRED_SECRET_LENGTH = new Map([
  ["AUTH_SECRET", 32],
  ["CP_SESSION_SECRET", 32],
  ["CRON_SECRET", 32],
  ["PAYMENT_WEBHOOK_SECRET", 32],
]);

export function parseEnvFile(contents) {
  const values = new Map();

  for (const line of contents.split(/\r?\n/u)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/u);
    if (!match) continue;

    let value = match[2];
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }

    values.set(match[1], value.trim());
  }

  return values;
}

export function validateProductionEnv(contents) {
  const values = parseEnvFile(contents);
  const invalid = new Set();
  const placeholder = /(?:change[\s_-]?me|replace[\s_-]?me|your[\s_-]?|placeholder|example|todo)/iu;
  const unresolvedValue = /\$\{[^}]+\}|\$[A-Z_][A-Z0-9_]*/u;

  for (const name of REQUIRED_PRODUCTION_VARIABLES) {
    const value = values.get(name);
    if (!value || placeholder.test(value) || unresolvedValue.test(value)) {
      invalid.add(name);
    }
  }

  if (values.has("NODE_ENV") && values.get("NODE_ENV") !== "production") {
    invalid.add("NODE_ENV");
  }

  const databaseUrl = values.get("DATABASE_URL");
  try {
    const parsedUrl = new URL(databaseUrl);
    if (!["postgres:", "postgresql:"].includes(parsedUrl.protocol)) {
      invalid.add("DATABASE_URL");
    }
  } catch {
    invalid.add("DATABASE_URL");
  }

  for (const [name, minLength] of REQUIRED_SECRET_LENGTH) {
    const value = values.get(name);
    if (value && value.length < minLength) invalid.add(name);
  }

  for (const name of ["OWNER_TELEGRAM_ID", "FOUNDER_TELEGRAM_CHAT_ID"]) {
    const value = values.get(name);
    if (value && !/^-?\d+$/u.test(value)) invalid.add(name);
  }

  const ownerEmail = values.get("OWNER_EMAIL");
  if (ownerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(ownerEmail)) {
    invalid.add("OWNER_EMAIL");
  }

  return [...invalid].sort();
}

export function validateProductionEnvFile(path = ".env") {
  let contents;
  try {
    contents = readFileSync(path, "utf8");
  } catch {
    return [...REQUIRED_PRODUCTION_VARIABLES].sort();
  }

  return validateProductionEnv(contents);
}
