import { spawn } from "node:child_process";
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadDatabaseConnection } from "./lib/postgres-connection.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const baselineMigration = "20261220204212_baseline";
const backupDirectory = resolve("/var/backups/pwa-app/database");
const latestPointer = join(backupDirectory, "latest.txt");
const maximumBackupAgeMs = 60 * 60 * 1000;

if (process.argv.includes("--help")) {
  console.log("Usage: node scripts/check-prisma-baseline.mjs");
  console.log(
    "Runs a read-only preflight for the one-time existing-VPS Prisma baseline adoption.",
  );
  process.exit(0);
}

const runCommand = (command, args, { env, captureStdout = false } = {}) =>
  new Promise((resolveCommand, rejectCommand) => {
    const child = spawn(command, args, {
      cwd: projectRoot,
      env,
      stdio: ["ignore", captureStdout ? "pipe" : "ignore", "ignore"],
    });
    let stdout = "";
    child.stdout?.setEncoding("utf8");
    child.stdout?.on("data", (chunk) => {
      stdout += chunk;
    });
    child.once("error", () =>
      rejectCommand(new Error("command could not be started")),
    );
    child.once("close", (code) => {
      resolveCommand({ code, stdout: stdout.trim() });
    });
  });

const quoteIdentifier = (identifier) => `"${identifier.replaceAll('"', '""')}"`;

const checkVerifiedBackup = async () => {
  if (!existsSync(latestPointer)) {
    throw new Error("verified backup is missing");
  }

  const requestedPath = readFileSync(latestPointer, "utf8").trim();
  if (!requestedPath) throw new Error("verified backup pointer is empty");

  const backupPath = realpathSync(requestedPath);
  if (
    dirname(backupPath) !== backupDirectory ||
    !backupPath.startsWith(`${backupDirectory}/`)
  ) {
    throw new Error("verified backup is outside the protected directory");
  }

  const backup = statSync(backupPath);
  const backupAgeMs = Date.now() - backup.mtimeMs;
  if (
    backup.size === 0 ||
    backupAgeMs < -5 * 60 * 1000 ||
    backupAgeMs > maximumBackupAgeMs
  ) {
    throw new Error(
      "verified backup is empty, future-dated, or older than one hour",
    );
  }

  const verification = await runCommand("pg_restore", [
    "--list",
    "--no-password",
    backupPath,
  ]);
  if (verification.code !== 0)
    throw new Error("verified backup cannot be read");
};

const queryBoolean = async (sql, database, postgresEnv) => {
  const result = await runCommand(
    "psql",
    [
      "--no-password",
      "--no-psqlrc",
      "--quiet",
      "--tuples-only",
      "--no-align",
      "--set=ON_ERROR_STOP=1",
      `--command=${sql}`,
      `--dbname=${database}`,
    ],
    { env: postgresEnv, captureStdout: true },
  );
  if (result.code !== 0 || !["t", "f"].includes(result.stdout)) {
    throw new Error("database history check failed");
  }
  return result.stdout === "t";
};

const checkMigrationHistory = async ({ database, postgresEnv, schema }) => {
  const migrationTable = `${quoteIdentifier(schema)}."_prisma_migrations"`;
  const tableLiteral = migrationTable.replaceAll("'", "''");
  const tableExists = await queryBoolean(
    `SELECT to_regclass('${tableLiteral}') IS NOT NULL`,
    database,
    postgresEnv,
  );

  if (!tableExists) return;

  const hasHistory = await queryBoolean(
    `SELECT EXISTS (SELECT 1 FROM ${migrationTable})`,
    database,
    postgresEnv,
  );
  if (hasHistory) {
    throw new Error("previous Prisma migration history exists");
  }
};

try {
  const connection = loadDatabaseConnection();
  await checkVerifiedBackup();
  await checkMigrationHistory(connection);

  const diff = await runCommand(
    "npx",
    [
      "prisma",
      "migrate",
      "diff",
      "--from-schema-datasource=prisma/schema.prisma",
      "--to-schema-datamodel=prisma/schema.prisma",
      "--exit-code",
    ],
    { env: process.env },
  );
  if (diff.code === 2) {
    throw new Error(
      "live database schema differs from the current Prisma schema",
    );
  }
  if (diff.code !== 0) throw new Error("Prisma schema drift check failed");

  console.log(
    "Baseline preflight passed: a recent verified backup exists, schema drift is absent, and migration history is empty or absent.",
  );
  console.log(
    "No database schema changes were made. Run once for the existing VPS only:",
  );
  console.log(`npx prisma migrate resolve --applied ${baselineMigration}`);
} catch {
  console.error(
    "Baseline preflight blocked. No changes were made; do not run migrate resolve. Check backup, schema drift, migration history, and database connectivity.",
  );
  process.exit(1);
}
