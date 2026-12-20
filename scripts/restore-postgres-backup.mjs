import { spawn } from "node:child_process";
import { readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { loadDatabaseConnection } from "./lib/postgres-connection.mjs";

const backupDirectory = resolve("/var/backups/pwa-app/database");
const latestPointer = join(backupDirectory, "latest.txt");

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
  if (process.env.CONFIRM_DATABASE_RESTORE !== "YES") {
    throw new Error("Set CONFIRM_DATABASE_RESTORE=YES to authorize destructive database restore.");
  }

  const requestedPath = process.env.DB_BACKUP_FILE
    ? resolve(process.env.DB_BACKUP_FILE)
    : resolve(readFileSync(latestPointer, "utf8").trim());
  const backupPath = realpathSync(requestedPath);
  if (!backupPath.startsWith(`${backupDirectory}/`) || dirname(backupPath) !== backupDirectory) {
    throw new Error("The selected backup is outside the protected backup directory.");
  }

  const { database, postgresEnv } = loadDatabaseConnection();
  await runCommand("pg_restore", ["--list", "--no-password", backupPath], postgresEnv);

  console.error(
    "Restoring the pre-migration database will replace the target database. Ensure the application and every other database writer are stopped.",
  );
  const maintenanceEnv = { ...postgresEnv, PGDATABASE: "postgres" };
  await runCommand(
    "pg_restore",
    [
      "--no-password",
      "--clean",
      "--if-exists",
      "--create",
      "--exit-on-error",
      `--dbname=postgres`,
      backupPath,
    ],
    maintenanceEnv,
  );

  await runCommand(
    "psql",
    ["--no-password", "--no-psqlrc", "--tuples-only", "--command=SELECT 1", `--dbname=${database}`],
    { ...postgresEnv, PGDATABASE: database },
  );

  console.log(`Database restore completed from verified backup: ${backupPath}`);
} catch {
  console.error(
    "Database restore failed. Keep the application stopped and investigate before retrying.",
  );
  process.exit(1);
}
