-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "HealthStatus" AS ENUM ('ONLINE', 'DEGRADED', 'DOWN');

-- CreateTable
CREATE TABLE IF NOT EXISTS "Post" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,

    CONSTRAINT "Post_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,
    "refresh_token_expires_in" INTEGER,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "ServiceCategory" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "shortDesc" TEXT NOT NULL,
    "fullDesc" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "Service" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "fullContent" TEXT,
    "features" TEXT[],
    "priceFrom" INTEGER NOT NULL,
    "priceNote" TEXT,
    "duration" TEXT NOT NULL,
    "isPopular" BOOLEAN NOT NULL DEFAULT false,
    "categoryId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "Lead" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "serviceSlug" TEXT,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "taxonomy_nodes" (
    "uid" VARCHAR(32) NOT NULL,
    "primary_parent_uid" VARCHAR(32),
    "secondary_parent_uids" JSONB NOT NULL DEFAULT '[]',
    "tree_path" VARCHAR(64) NOT NULL,
    "level" SMALLINT NOT NULL,
    "node_type" VARCHAR(20) NOT NULL,
    "version_added" VARCHAR(16) NOT NULL,
    "lifecycle_stage" VARCHAR(20) NOT NULL DEFAULT 'active',
    "replaced_by_uid" VARCHAR(32),
    "review_date" VARCHAR(16) NOT NULL,
    "slug" VARCHAR(160) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "semantic_summary" TEXT NOT NULL,
    "synonyms" JSONB NOT NULL DEFAULT '[]',
    "negative_keywords" JSONB NOT NULL DEFAULT '[]',
    "artifact" TEXT,
    "kpi" TEXT,
    "pricing_model" VARCHAR(64),
    "tier" VARCHAR(32),
    "allowed_facets" JSONB NOT NULL DEFAULT '[]',
    "prerequisite_uids" JSONB NOT NULL DEFAULT '[]',
    "upsell_uids" JSONB NOT NULL DEFAULT '[]',
    "includes_uids" JSONB NOT NULL DEFAULT '[]',
    "price_from_kopecks" INTEGER,
    "duration_days" INTEGER,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "deleted_at" TIMESTAMPTZ(6),
    "seo_title" VARCHAR(160),
    "seo_description" VARCHAR(320),
    "og_image" VARCHAR(255),
    "no_index" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "taxonomy_nodes_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "consent_logs" (
    "id" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "document_version" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "consent_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "lead_outbox" (
    "id" TEXT NOT NULL,
    "lead_id" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "available_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processed_at" TIMESTAMP(3),
    "last_error" TEXT,
    "payload_json" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lead_outbox_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "satellite_projects" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "domain" TEXT,
    "api_key_hash" TEXT NOT NULL,
    "webhook_secret" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "preset" TEXT NOT NULL DEFAULT 'services',
    "health_status" "HealthStatus" NOT NULL DEFAULT 'ONLINE',
    "last_heartbeat_at" TIMESTAMP(3),
    "db_latency_ms" INTEGER,
    "current_release_sha" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "satellite_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "satellite_event_logs" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "severity" TEXT NOT NULL DEFAULT 'info',
    "payload_json" JSONB NOT NULL,
    "nonce" TEXT NOT NULL,
    "is_resolved" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "satellite_event_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX IF NOT EXISTS "Post_name_idx" ON "Post"("name");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "ServiceCategory_slug_key" ON "ServiceCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Service_slug_key" ON "Service"("slug");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "taxonomy_nodes_slug_key" ON "taxonomy_nodes"("slug");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_active_sort" ON "taxonomy_nodes"("lifecycle_stage", "deleted_at", "sort_order");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_facets_gin" ON "taxonomy_nodes" USING GIN ("allowed_facets");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_parent" ON "taxonomy_nodes"("primary_parent_uid");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_secondary_gin" ON "taxonomy_nodes" USING GIN ("secondary_parent_uids");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_synonyms_gin" ON "taxonomy_nodes" USING GIN ("synonyms");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_tree_path" ON "taxonomy_nodes"("tree_path");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "idx_taxonomy_type_stage" ON "taxonomy_nodes"("node_type", "lifecycle_stage");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "consent_logs_subject_idx" ON "consent_logs"("subject");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "lead_outbox_status_available_at_idx" ON "lead_outbox"("status", "available_at");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "lead_outbox_lead_id_idx" ON "lead_outbox"("lead_id");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "satellite_projects_slug_key" ON "satellite_projects"("slug");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "satellite_projects_api_key_hash_key" ON "satellite_projects"("api_key_hash");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "satellite_event_logs_project_id_created_at_idx" ON "satellite_event_logs"("project_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "satellite_event_logs_project_id_nonce_key" ON "satellite_event_logs"("project_id", "nonce");

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Service" ADD CONSTRAINT "Service_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "ServiceCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "taxonomy_nodes" ADD CONSTRAINT "taxonomy_nodes_primary_parent_uid_fkey" FOREIGN KEY ("primary_parent_uid") REFERENCES "taxonomy_nodes"("uid") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "taxonomy_nodes" ADD CONSTRAINT "taxonomy_nodes_replaced_by_uid_fkey" FOREIGN KEY ("replaced_by_uid") REFERENCES "taxonomy_nodes"("uid") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "satellite_event_logs" ADD CONSTRAINT "satellite_event_logs_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "satellite_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

