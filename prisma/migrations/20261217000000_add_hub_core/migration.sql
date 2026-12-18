DO $$ BEGIN
    CREATE TYPE "SatelliteHealthStatus" AS ENUM ('ONLINE', 'DEGRADED', 'DOWN');
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
    CREATE TYPE "SatelliteEventType" AS ENUM ('HEARTBEAT', 'NEW_LEAD', 'PAYMENT_PAID', 'BACKUP_OK', 'CRITICAL_ERROR', 'SLA_BREACH');
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "SatelliteProject" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "preset" TEXT NOT NULL,
    "scaleTier" TEXT NOT NULL DEFAULT 'single',
    "apiKeyHash" TEXT NOT NULL,
    "webhookSecret" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastHeartbeatAt" TIMESTAMP(3),
    "healthStatus" "SatelliteHealthStatus" NOT NULL DEFAULT 'DOWN',
    "dbLatencyMs" INTEGER,
    "currentReleaseSha" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "SatelliteProject_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "SatelliteProject_slug_key" ON "SatelliteProject"("slug");
CREATE UNIQUE INDEX IF NOT EXISTS "SatelliteProject_domain_key" ON "SatelliteProject"("domain");
CREATE UNIQUE INDEX IF NOT EXISTS "SatelliteProject_apiKeyHash_key" ON "SatelliteProject"("apiKeyHash");
CREATE INDEX IF NOT EXISTS "SatelliteProject_healthStatus_isActive_idx" ON "SatelliteProject"("healthStatus", "isActive");
CREATE INDEX IF NOT EXISTS "SatelliteProject_lastHeartbeatAt_idx" ON "SatelliteProject"("lastHeartbeatAt");

CREATE TABLE IF NOT EXISTS "SatelliteEventLog" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "eventType" "SatelliteEventType" NOT NULL,
    "severity" TEXT NOT NULL DEFAULT 'info',
    "payloadJson" JSONB NOT NULL,
    "nonce" TEXT,
    "isResolved" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SatelliteEventLog_pkey" PRIMARY KEY ("id")
);
ALTER TABLE "SatelliteEventLog"
    DROP CONSTRAINT IF EXISTS "SatelliteEventLog_projectId_fkey";
ALTER TABLE "SatelliteEventLog"
    ADD CONSTRAINT "SatelliteEventLog_projectId_fkey"
    FOREIGN KEY ("projectId") REFERENCES "SatelliteProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SatelliteEventLog" ALTER COLUMN "isResolved" SET DEFAULT false;
CREATE UNIQUE INDEX IF NOT EXISTS "SatelliteEventLog_projectId_nonce_key" ON "SatelliteEventLog"("projectId", "nonce");
CREATE INDEX IF NOT EXISTS "SatelliteEventLog_eventType_createdAt_idx" ON "SatelliteEventLog"("eventType", "createdAt");
CREATE INDEX IF NOT EXISTS "SatelliteEventLog_projectId_createdAt_idx" ON "SatelliteEventLog"("projectId", "createdAt");
CREATE INDEX IF NOT EXISTS "SatelliteEventLog_severity_isResolved_idx" ON "SatelliteEventLog"("severity", "isResolved");

CREATE TABLE IF NOT EXISTS "ConsentLog" (
    "id" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "documentVersion" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ipHash" TEXT,
    "userAgentHash" TEXT,
    CONSTRAINT "ConsentLog_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "ConsentLog_subject_acceptedAt_idx" ON "ConsentLog"("subject", "acceptedAt");
CREATE INDEX IF NOT EXISTS "ConsentLog_purpose_acceptedAt_idx" ON "ConsentLog"("purpose", "acceptedAt");

CREATE TABLE IF NOT EXISTS "AuditLog" (
    "id" TEXT NOT NULL,
    "actorId" TEXT,
    "action" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "AuditLog_actorId_createdAt_idx" ON "AuditLog"("actorId", "createdAt");
CREATE INDEX IF NOT EXISTS "AuditLog_entityType_entityId_idx" ON "AuditLog"("entityType", "entityId");

CREATE TABLE IF NOT EXISTS "LeadOutbox" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "eventType" TEXT NOT NULL DEFAULT 'lead.created',
    "payloadJson" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "availableAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),
    "lastError" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "LeadOutbox_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "LeadOutbox_status_availableAt_idx" ON "LeadOutbox"("status", "availableAt");
CREATE INDEX IF NOT EXISTS "LeadOutbox_leadId_idx" ON "LeadOutbox"("leadId");

CREATE TABLE IF NOT EXISTS "Redirect" (
    "id" TEXT NOT NULL,
    "fromPath" TEXT NOT NULL,
    "toPath" TEXT NOT NULL,
    "code" INTEGER NOT NULL DEFAULT 308,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Redirect_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Redirect_fromPath_key" ON "Redirect"("fromPath");
CREATE INDEX IF NOT EXISTS "Redirect_isActive_idx" ON "Redirect"("isActive");

CREATE TABLE IF NOT EXISTS "SiteSetting" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "SiteSetting_key_key" ON "SiteSetting"("key");
