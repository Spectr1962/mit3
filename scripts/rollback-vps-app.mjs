import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";

const releaseId = process.argv[2];
if (!/^[a-f0-9]{40}$/u.test(releaseId ?? "")) {
  console.error("A full Git commit SHA is required to select the previous release backup.");
  process.exit(1);
}

const appDirectory = "/var/www/pwa-app";
const releaseBackup = resolve(`/var/backups/pwa-app/releases/${releaseId}`);
const migrationMarker = join(releaseBackup, "migration-in-progress");

if (existsSync(migrationMarker)) {
  console.error(
    "Database migration state is uncertain. Keep the application stopped, restore the verified database backup, then remove the migration marker before restoring the old application.",
  );
  process.exit(1);
}

const requiredFiles = ["next", "public", "package.json", "package-lock.json", "next.config.js"];
if (requiredFiles.some((file) => !existsSync(join(releaseBackup, file)))) {
  console.error("Previous application backup is incomplete; the application was not restarted.");
  process.exit(1);
}

const run = (command, args) => {
  const result = spawnSync(command, args, { cwd: appDirectory, stdio: "inherit" });
  if (result.error || result.status !== 0) {
    throw new Error(`${command} failed during application rollback.`);
  }
};

try {
  run("pm2", ["stop", "pwa-app"]);

  for (const file of ["next", "public"]) {
    const destination = join(appDirectory, file === "next" ? ".next" : file);
    rmSync(destination, { recursive: true, force: true });
    cpSync(join(releaseBackup, file), destination, { recursive: true });
  }
  for (const file of ["package.json", "package-lock.json", "next.config.js"]) {
    cpSync(join(releaseBackup, file), join(appDirectory, file));
  }

  run("npm", ["ci"]);
  run("pm2", ["restart", "pwa-app", "--update-env"]);
  run("pm2", ["save"]);

  let healthy = false;
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const result = spawnSync(
      "curl",
      ["--fail", "--silent", "--show-error", "--max-time", "5", "--output", "/dev/null", "http://127.0.0.1:3000/api/health"],
      { stdio: "ignore" },
    );
    if (result.status === 0) {
      healthy = true;
      break;
    }
    spawnSync("sleep", ["3"], { stdio: "ignore" });
  }

  if (!healthy) {
    run("pm2", ["stop", "pwa-app"]);
    throw new Error("The previous application build failed its health check.");
  }

  console.log("Previous application build restored and healthy.");
} catch (error) {
  console.error(
    `Application rollback failed; keep service status under operator control. ${error instanceof Error ? error.message : "Unknown rollback error."}`,
  );
  process.exit(1);
}
