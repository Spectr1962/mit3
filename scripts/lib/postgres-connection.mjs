import { readFileSync } from "node:fs";
import { parseEnvFile } from "./production-env.mjs";

export function loadDatabaseConnection(envPath = ".env") {
  const env = parseEnvFile(readFileSync(envPath, "utf8"));
  const databaseUrl = env.get("DATABASE_URL");
  const url = new URL(databaseUrl);

  if (!["postgres:", "postgresql:"].includes(url.protocol)) {
    throw new Error("DATABASE_URL must use PostgreSQL.");
  }

  const database = decodeURIComponent(url.pathname.slice(1));
  if (!database) throw new Error("DATABASE_URL must include a database name.");

  const postgresEnv = {
    ...process.env,
    PGHOST: url.hostname.replace(/^\[|\]$/gu, ""),
    PGPORT: url.port || "5432",
    PGDATABASE: database,
    PGAPPNAME: "mit3-vps-deploy",
  };
  if (url.username) postgresEnv.PGUSER = decodeURIComponent(url.username);
  if (url.password) postgresEnv.PGPASSWORD = decodeURIComponent(url.password);

  for (const [parameter, variable] of [
    ["sslmode", "PGSSLMODE"],
    ["sslcert", "PGSSLCERT"],
    ["sslkey", "PGSSLKEY"],
    ["sslrootcert", "PGSSLROOTCERT"],
  ]) {
    const value = url.searchParams.get(parameter);
    if (value) postgresEnv[variable] = value;
  }

  return {
    database,
    postgresEnv,
    schema: url.searchParams.get("schema") || "public",
  };
}
