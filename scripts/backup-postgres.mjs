import { spawn } from "node:child_process";
import {
  chmodSync,
  mkdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { loadDatabaseConnection } from "./lib/postgres-connection.mjs";

const backupDirectory = "/var/backups/pwa-app/database";
process.umask(0o077);

const runCommand = (command, args, env) =>
  new Promise((resolveCommand, rejectCommand) => {
    const child = spawn(command, args, {
      env,
      stdio: ["ignore", "ignore", "ignore"],
    });
    child.once("error", () => rejectCommand(new Error(`${command} could not be started.`)));
    child.once("close", (code) => {
      if (code === 0) resolveCommand();
      else rejectCommand(new Error(`${command} exited with status ${code ?? "unknown"}.`));
    });
  });

try {
  const { database, postgresEnv } = loadDatabaseConnection();
  mkdirSync(backupDirectory, { recursive: true, mode: 0o700 });
  chmodSync(backupDirectory, 0o700);

  const backupPath = join(
    backupDirectory,
    `mit3-${new Date().toISOString().replace(/[-:.]/gu, "")}-${process.pid}.dump`,
  );
  const dumpEnv = { ...postgresEnv, PGDATABASE: database };

  await runCommand(
    "pg_dump",
    ["--no-password", "--format=custom", "--create", `--file=${backupPath}`],
    dumpEnv,
  );

  if (statSync(backupPath).size === 0) {
    throw new Error("The generated database backup is empty.");
  }

  await runCommand("pg_restore", ["--list", "--no-password", backupPath], dumpEnv);
  chmodSync(backupPath, 0o600);
  const latestPointer = join(backupDirectory, "latest.txt");
  writeFileSync(latestPointer, `${backupPath}\n`, {
    mode: 0o600,
  });
  chmodSync(latestPointer, 0o600);

  console.log(`Verified pre-migration PostgreSQL backup: ${backupPath}`);
} catch {
  console.error("PostgreSQL backup failed; migrations are blocked. Check database connectivity and backup tooling.");
  process.exit(1);
}
