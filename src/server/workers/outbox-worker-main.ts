import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const { runOutboxWorker } = await import("./outbox-worker");
await runOutboxWorker();
