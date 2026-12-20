-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "vector";

-- CreateEnum
CREATE TYPE "GlobalRole" AS ENUM ('USER', 'SUPERADMIN');

-- CreateEnum
CREATE TYPE "WorkspaceRole" AS ENUM ('OWNER', 'MARKETER', 'ACCOUNTANT');

-- CreateEnum
CREATE TYPE "ScaleTier" AS ENUM ('T1_MICRO', 'T2_SMALL', 'T3_MEDIUM', 'T4_ENTERPRISE');

-- CreateEnum
CREATE TYPE "InfraTier" AS ENUM ('I0_NONE', 'I1_BASIC', 'I2_CUSTOM', 'I3_HIGHLOAD');

-- CreateEnum
CREATE TYPE "LifecycleStatus" AS ENUM ('DRAFT', 'ACTIVE', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "DripRolloutStatus" AS ENUM ('QUEUED', 'GUARDRAIL_HOLD', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('DRAFT_ESTIMATE', 'AWAITING_PAYMENT', 'PAID_PROVISIONING', 'ACTIVE_DELIVERY', 'LIVE_PRODUCTION', 'CANCELLED');

-- CreateEnum
CREATE TYPE "MilestoneStatus" AS ENUM ('PENDING', 'AWAITING_CLIENT_INPUT', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'OVERDUE');

-- CreateEnum
CREATE TYPE "TaxRegimeMode" AS ENUM ('NPD', 'IP');

-- CreateEnum
CREATE TYPE "InvoiceStatus" AS ENUM ('DRAFT', 'ISSUED', 'PAID', 'EXPIRED', 'CANCELLED', 'REFUNDED');

-- CreateEnum
CREATE TYPE "PaymentProviderType" AS ENUM ('NPD_MANUAL_SBP', 'NPD_B2B_INVOICE', 'YUKASSA_SBP', 'IP_B2B_EDO');

-- CreateEnum
CREATE TYPE "KnowledgeStatus" AS ENUM ('UPLOADED', 'PARSING', 'READY', 'ERROR');

-- CreateEnum
CREATE TYPE "ActionQueueType" AS ENUM ('NEW_HOT_LEAD', 'PROVISIONING_FAILED', 'SLA_BURNING', 'COMPLIANCE_MODERATION', 'RAG_PARSING_ERROR', 'NPD_LIMIT_WARNING', 'KILL_SWITCH_TRIGGERED');

-- CreateEnum
CREATE TYPE "ActionQueueStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'DISMISSED');

-- CreateEnum
CREATE TYPE "LegalDocType" AS ENUM ('PUBLIC_OFFER_NPD', 'PUBLIC_OFFER_IP', 'PRIVACY_POLICY_152FZ', 'MARKETING_CONSENT');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT,
    "telegramChatId" TEXT,
    "telegramHandle" TEXT,
    "yandexId" TEXT,
    "fullName" TEXT,
    "phoneEncrypted" TEXT,
    "phoneMasked" TEXT,
    "role" "GlobalRole" NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthAccount" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "credentialData" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuthAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClientWorkspace" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "companyName" TEXT,
    "inn" TEXT,
    "kpp" TEXT,
    "legalAddress" TEXT,
    "industryId" TEXT,
    "scaleTier" "ScaleTier" NOT NULL DEFAULT 'T1_MICRO',
    "infraTier" "InfraTier" NOT NULL DEFAULT 'I0_NONE',
    "upgradeCreditRub" INTEGER NOT NULL DEFAULT 0,
    "isPaidActive" BOOLEAN NOT NULL DEFAULT false,
    "leadContextJson" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClientWorkspace_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WorkspaceMember" (
    "id" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" "WorkspaceRole" NOT NULL DEFAULT 'OWNER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WorkspaceMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WorkspaceInvite" (
    "id" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "invitedById" TEXT NOT NULL,
    "email" TEXT,
    "role" "WorkspaceRole" NOT NULL DEFAULT 'ACCOUNTANT',
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "acceptedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WorkspaceInvite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MacroSector" (
    "id" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MacroSector_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IndustryNode" (
    "id" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "macroSectorId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "avgCheckLabel" TEXT,
    "aiHookTitle" TEXT,
    "status" "LifecycleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "IndustryNode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceItem" (
    "id" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "parentUid" TEXT,
    "title" TEXT NOT NULL,
    "shortSummary" TEXT NOT NULL,
    "basePriceRub" INTEGER NOT NULL,
    "slaDays" INTEGER NOT NULL DEFAULT 7,
    "deliverableText" TEXT NOT NULL,
    "status" "LifecycleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceBundle" (
    "id" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "tierBadge" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT NOT NULL,
    "basePriceRub" INTEGER NOT NULL,
    "slaDays" INTEGER NOT NULL DEFAULT 14,
    "isOneTimeAudit" BOOLEAN NOT NULL DEFAULT false,
    "retainerUpsellUid" TEXT,
    "status" "LifecycleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceBundle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BundleServiceItem" (
    "id" TEXT NOT NULL,
    "bundleId" TEXT NOT NULL,
    "serviceId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "BundleServiceItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NicheSolutionPage" (
    "id" TEXT NOT NULL,
    "industryId" TEXT NOT NULL,
    "bundleId" TEXT NOT NULL,
    "fullSlug" TEXT NOT NULL,
    "h1Title" TEXT NOT NULL,
    "directAnswerBox" TEXT NOT NULL,
    "faqJson" JSONB NOT NULL,
    "rolloutBatch" INTEGER NOT NULL DEFAULT 1,
    "dripStatus" "DripRolloutStatus" NOT NULL DEFAULT 'QUEUED',
    "guardrailReason" TEXT,
    "publishedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NicheSolutionPage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaCase" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "industryLabel" TEXT NOT NULL,
    "beforeMetrics" JSONB NOT NULL,
    "afterMetrics" JSONB NOT NULL,
    "summaryMd" TEXT NOT NULL,
    "eridToken" TEXT,
    "status" "LifecycleStatus" NOT NULL DEFAULT 'ACTIVE',
    "lastReviewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "publishedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MediaCase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProvisioningPlaybook" (
    "id" TEXT NOT NULL,
    "bundleId" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "milestonesTemplate" JSONB NOT NULL,
    "metricKeysTemplate" TEXT[],
    "welcomeMessageMd" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProvisioningPlaybook_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClientProject" (
    "id" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "status" "ProjectStatus" NOT NULL DEFAULT 'DRAFT_ESTIMATE',
    "scaleTier" "ScaleTier" NOT NULL,
    "infraTier" "InfraTier" NOT NULL,
    "selectedBundleUid" TEXT,
    "retainerUpsellUid" TEXT,
    "totalAmountRub" INTEGER NOT NULL,
    "discountAppliedRub" INTEGER NOT NULL DEFAULT 0,
    "priceSnapshotJson" JSONB NOT NULL,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClientProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProvisioningRun" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "playbookId" TEXT,
    "status" TEXT NOT NULL,
    "errorMessage" TEXT,
    "executedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProvisioningRun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectMilestone" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "stepOrder" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "status" "MilestoneStatus" NOT NULL DEFAULT 'PENDING',
    "clientChecklist" JSONB,
    "dueAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectMilestone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectArtifact" (
    "id" TEXT NOT NULL,
    "milestoneId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "artifactType" TEXT NOT NULL,
    "s3Key" TEXT,
    "payloadJson" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectArtifact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BillingInvoice" (
    "id" TEXT NOT NULL,
    "invoiceNumber" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "taxRegime" "TaxRegimeMode" NOT NULL DEFAULT 'NPD',
    "providerType" "PaymentProviderType" NOT NULL,
    "amountRub" INTEGER NOT NULL,
    "status" "InvoiceStatus" NOT NULL DEFAULT 'ISSUED',
    "payerRequisites" JSONB NOT NULL,
    "invoicePdfS3Key" TEXT,
    "actOrUpdS3Key" TEXT,
    "edoDocumentId" TEXT,
    "moyNalogReceipt" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "paidAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BillingInvoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PaymentTransaction" (
    "id" TEXT NOT NULL,
    "invoiceId" TEXT NOT NULL,
    "provider" "PaymentProviderType" NOT NULL,
    "externalEventId" TEXT NOT NULL,
    "amountRub" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "rawWebhookJson" JSONB NOT NULL,
    "processedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PaymentTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TaxPeriodLedger" (
    "id" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "taxRegime" "TaxRegimeMode" NOT NULL,
    "totalIncomeRub" INTEGER NOT NULL DEFAULT 0,
    "limitAlertSent" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TaxPeriodLedger_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeSource" (
    "id" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "s3Key" TEXT NOT NULL,
    "fileSizeByte" INTEGER NOT NULL,
    "pageCount" INTEGER NOT NULL DEFAULT 0,
    "status" "KnowledgeStatus" NOT NULL DEFAULT 'UPLOADED',
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KnowledgeSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KnowledgeChunk" (
    "id" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "sourceId" TEXT NOT NULL,
    "chunkIndex" INTEGER NOT NULL,
    "contentText" TEXT NOT NULL,
    "embedding" vector(1536) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KnowledgeChunk_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MetricSnapshot" (
    "id" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "metricKey" TEXT NOT NULL,
    "metricValue" DOUBLE PRECISION NOT NULL,
    "sourceTag" TEXT NOT NULL DEFAULT 'n8n_webhook',
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MetricSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SharedReport" (
    "id" TEXT NOT NULL,
    "hash" TEXT NOT NULL,
    "domainNormalized" TEXT NOT NULL,
    "userId" TEXT,
    "workspaceId" TEXT,
    "publicReportJson" JSONB NOT NULL,
    "internalLeadDossierJson" JSONB,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SharedReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GeoRadarDomainCache" (
    "id" TEXT NOT NULL,
    "domainNormalized" TEXT NOT NULL,
    "cachedResultJson" JSONB NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GeoRadarDomainCache_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RateLimitBucket" (
    "id" TEXT NOT NULL,
    "bucketKey" TEXT NOT NULL,
    "hitsCount" INTEGER NOT NULL DEFAULT 1,
    "windowReset" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RateLimitBucket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AiUsageLog" (
    "id" TEXT NOT NULL,
    "featureKey" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "modelName" TEXT NOT NULL,
    "promptVersionId" TEXT,
    "workspaceId" TEXT,
    "tokensIn" INTEGER NOT NULL,
    "tokensOut" INTEGER NOT NULL,
    "costRub" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AiUsageLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActionQueueItem" (
    "id" TEXT NOT NULL,
    "type" "ActionQueueType" NOT NULL,
    "status" "ActionQueueStatus" NOT NULL DEFAULT 'OPEN',
    "priority" INTEGER NOT NULL DEFAULT 1,
    "title" TEXT NOT NULL,
    "detailsJson" JSONB,
    "entityRef" TEXT,
    "resolvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ActionQueueItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdminAuditLog" (
    "id" TEXT NOT NULL,
    "actorUserId" TEXT NOT NULL,
    "actionType" TEXT NOT NULL,
    "targetId" TEXT,
    "ipSubnet" TEXT NOT NULL,
    "userAgent" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdminAuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecoveryCode" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RecoveryCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PromptVersion" (
    "id" TEXT NOT NULL,
    "promptKey" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "systemPrompt" TEXT NOT NULL,
    "stopWordsArray" TEXT[],
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PromptVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SystemSetting" (
    "key" TEXT NOT NULL,
    "valueJson" JSONB NOT NULL,
    "description" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SystemSetting_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "WebhookEventLog" (
    "id" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "externalEventId" TEXT NOT NULL,
    "eventType" TEXT NOT NULL,
    "payloadJson" JSONB NOT NULL,
    "status" TEXT NOT NULL,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WebhookEventLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalDocVersion" (
    "id" TEXT NOT NULL,
    "docType" "LegalDocType" NOT NULL,
    "versionCode" TEXT NOT NULL,
    "contentMd" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LegalDocVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsentLog" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "subjectHash" TEXT NOT NULL,
    "docVersionId" TEXT NOT NULL,
    "ipAddress" TEXT NOT NULL,
    "userAgent" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConsentLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_telegramChatId_key" ON "User"("telegramChatId");

-- CreateIndex
CREATE UNIQUE INDEX "User_yandexId_key" ON "User"("yandexId");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE INDEX "AuthAccount_userId_idx" ON "AuthAccount"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AuthAccount_provider_providerAccountId_key" ON "AuthAccount"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "ClientWorkspace_slug_key" ON "ClientWorkspace"("slug");

-- CreateIndex
CREATE INDEX "ClientWorkspace_inn_idx" ON "ClientWorkspace"("inn");

-- CreateIndex
CREATE INDEX "ClientWorkspace_isPaidActive_idx" ON "ClientWorkspace"("isPaidActive");

-- CreateIndex
CREATE INDEX "WorkspaceMember_userId_idx" ON "WorkspaceMember"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "WorkspaceMember_workspaceId_userId_key" ON "WorkspaceMember"("workspaceId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "WorkspaceInvite_token_key" ON "WorkspaceInvite"("token");

-- CreateIndex
CREATE INDEX "WorkspaceInvite_workspaceId_idx" ON "WorkspaceInvite"("workspaceId");

-- CreateIndex
CREATE INDEX "WorkspaceInvite_expiresAt_idx" ON "WorkspaceInvite"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "MacroSector_uid_key" ON "MacroSector"("uid");

-- CreateIndex
CREATE UNIQUE INDEX "IndustryNode_uid_key" ON "IndustryNode"("uid");

-- CreateIndex
CREATE UNIQUE INDEX "IndustryNode_slug_key" ON "IndustryNode"("slug");

-- CreateIndex
CREATE INDEX "IndustryNode_macroSectorId_idx" ON "IndustryNode"("macroSectorId");

-- CreateIndex
CREATE INDEX "IndustryNode_status_idx" ON "IndustryNode"("status");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceItem_uid_key" ON "ServiceItem"("uid");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceItem_slug_key" ON "ServiceItem"("slug");

-- CreateIndex
CREATE INDEX "ServiceItem_status_idx" ON "ServiceItem"("status");

-- CreateIndex
CREATE INDEX "ServiceItem_level_idx" ON "ServiceItem"("level");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceBundle_uid_key" ON "ServiceBundle"("uid");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceBundle_slug_key" ON "ServiceBundle"("slug");

-- CreateIndex
CREATE INDEX "ServiceBundle_status_idx" ON "ServiceBundle"("status");

-- CreateIndex
CREATE INDEX "BundleServiceItem_serviceId_idx" ON "BundleServiceItem"("serviceId");

-- CreateIndex
CREATE UNIQUE INDEX "BundleServiceItem_bundleId_serviceId_key" ON "BundleServiceItem"("bundleId", "serviceId");

-- CreateIndex
CREATE UNIQUE INDEX "NicheSolutionPage_fullSlug_key" ON "NicheSolutionPage"("fullSlug");

-- CreateIndex
CREATE INDEX "NicheSolutionPage_dripStatus_rolloutBatch_idx" ON "NicheSolutionPage"("dripStatus", "rolloutBatch");

-- CreateIndex
CREATE UNIQUE INDEX "NicheSolutionPage_industryId_bundleId_key" ON "NicheSolutionPage"("industryId", "bundleId");

-- CreateIndex
CREATE UNIQUE INDEX "MediaCase_slug_key" ON "MediaCase"("slug");

-- CreateIndex
CREATE INDEX "MediaCase_status_lastReviewedAt_idx" ON "MediaCase"("status", "lastReviewedAt");

-- CreateIndex
CREATE UNIQUE INDEX "ProvisioningPlaybook_bundleId_key" ON "ProvisioningPlaybook"("bundleId");

-- CreateIndex
CREATE INDEX "ClientProject_workspaceId_status_idx" ON "ClientProject"("workspaceId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "ProvisioningRun_projectId_key" ON "ProvisioningRun"("projectId");

-- CreateIndex
CREATE INDEX "ProjectMilestone_projectId_stepOrder_idx" ON "ProjectMilestone"("projectId", "stepOrder");

-- CreateIndex
CREATE INDEX "ProjectMilestone_status_dueAt_idx" ON "ProjectMilestone"("status", "dueAt");

-- CreateIndex
CREATE INDEX "ProjectArtifact_milestoneId_idx" ON "ProjectArtifact"("milestoneId");

-- CreateIndex
CREATE UNIQUE INDEX "BillingInvoice_invoiceNumber_key" ON "BillingInvoice"("invoiceNumber");

-- CreateIndex
CREATE INDEX "BillingInvoice_workspaceId_status_idx" ON "BillingInvoice"("workspaceId", "status");

-- CreateIndex
CREATE INDEX "BillingInvoice_status_expiresAt_idx" ON "BillingInvoice"("status", "expiresAt");

-- CreateIndex
CREATE INDEX "PaymentTransaction_invoiceId_idx" ON "PaymentTransaction"("invoiceId");

-- CreateIndex
CREATE UNIQUE INDEX "PaymentTransaction_provider_externalEventId_key" ON "PaymentTransaction"("provider", "externalEventId");

-- CreateIndex
CREATE UNIQUE INDEX "TaxPeriodLedger_year_taxRegime_key" ON "TaxPeriodLedger"("year", "taxRegime");

-- CreateIndex
CREATE INDEX "KnowledgeSource_workspaceId_status_idx" ON "KnowledgeSource"("workspaceId", "status");

-- CreateIndex
CREATE INDEX "KnowledgeChunk_workspaceId_idx" ON "KnowledgeChunk"("workspaceId");

-- CreateIndex
CREATE INDEX "KnowledgeChunk_sourceId_idx" ON "KnowledgeChunk"("sourceId");

-- CreateIndex
CREATE INDEX "MetricSnapshot_workspaceId_metricKey_recordedAt_idx" ON "MetricSnapshot"("workspaceId", "metricKey", "recordedAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "SharedReport_hash_key" ON "SharedReport"("hash");

-- CreateIndex
CREATE INDEX "SharedReport_expiresAt_idx" ON "SharedReport"("expiresAt");

-- CreateIndex
CREATE INDEX "SharedReport_domainNormalized_idx" ON "SharedReport"("domainNormalized");

-- CreateIndex
CREATE UNIQUE INDEX "GeoRadarDomainCache_domainNormalized_key" ON "GeoRadarDomainCache"("domainNormalized");

-- CreateIndex
CREATE INDEX "GeoRadarDomainCache_expiresAt_idx" ON "GeoRadarDomainCache"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "RateLimitBucket_bucketKey_key" ON "RateLimitBucket"("bucketKey");

-- CreateIndex
CREATE INDEX "RateLimitBucket_windowReset_idx" ON "RateLimitBucket"("windowReset");

-- CreateIndex
CREATE INDEX "AiUsageLog_createdAt_idx" ON "AiUsageLog"("createdAt");

-- CreateIndex
CREATE INDEX "AiUsageLog_featureKey_createdAt_idx" ON "AiUsageLog"("featureKey", "createdAt");

-- CreateIndex
CREATE INDEX "ActionQueueItem_status_priority_createdAt_idx" ON "ActionQueueItem"("status", "priority", "createdAt");

-- CreateIndex
CREATE INDEX "AdminAuditLog_actorUserId_createdAt_idx" ON "AdminAuditLog"("actorUserId", "createdAt" DESC);

-- CreateIndex
CREATE INDEX "RecoveryCode_userId_idx" ON "RecoveryCode"("userId");

-- CreateIndex
CREATE INDEX "PromptVersion_promptKey_isActive_idx" ON "PromptVersion"("promptKey", "isActive");

-- CreateIndex
CREATE UNIQUE INDEX "PromptVersion_promptKey_version_key" ON "PromptVersion"("promptKey", "version");

-- CreateIndex
CREATE INDEX "WebhookEventLog_provider_createdAt_idx" ON "WebhookEventLog"("provider", "createdAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "WebhookEventLog_provider_externalEventId_key" ON "WebhookEventLog"("provider", "externalEventId");

-- CreateIndex
CREATE UNIQUE INDEX "LegalDocVersion_docType_versionCode_key" ON "LegalDocVersion"("docType", "versionCode");

-- CreateIndex
CREATE INDEX "ConsentLog_userId_idx" ON "ConsentLog"("userId");

-- CreateIndex
CREATE INDEX "ConsentLog_subjectHash_idx" ON "ConsentLog"("subjectHash");

-- AddForeignKey
ALTER TABLE "AuthAccount" ADD CONSTRAINT "AuthAccount_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClientWorkspace" ADD CONSTRAINT "ClientWorkspace_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "IndustryNode"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkspaceMember" ADD CONSTRAINT "WorkspaceMember_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkspaceMember" ADD CONSTRAINT "WorkspaceMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkspaceInvite" ADD CONSTRAINT "WorkspaceInvite_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkspaceInvite" ADD CONSTRAINT "WorkspaceInvite_invitedById_fkey" FOREIGN KEY ("invitedById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IndustryNode" ADD CONSTRAINT "IndustryNode_macroSectorId_fkey" FOREIGN KEY ("macroSectorId") REFERENCES "MacroSector"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BundleServiceItem" ADD CONSTRAINT "BundleServiceItem_bundleId_fkey" FOREIGN KEY ("bundleId") REFERENCES "ServiceBundle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BundleServiceItem" ADD CONSTRAINT "BundleServiceItem_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "ServiceItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NicheSolutionPage" ADD CONSTRAINT "NicheSolutionPage_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "IndustryNode"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NicheSolutionPage" ADD CONSTRAINT "NicheSolutionPage_bundleId_fkey" FOREIGN KEY ("bundleId") REFERENCES "ServiceBundle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProvisioningPlaybook" ADD CONSTRAINT "ProvisioningPlaybook_bundleId_fkey" FOREIGN KEY ("bundleId") REFERENCES "ServiceBundle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClientProject" ADD CONSTRAINT "ClientProject_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProvisioningRun" ADD CONSTRAINT "ProvisioningRun_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "ClientProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectMilestone" ADD CONSTRAINT "ProjectMilestone_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "ClientProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectArtifact" ADD CONSTRAINT "ProjectArtifact_milestoneId_fkey" FOREIGN KEY ("milestoneId") REFERENCES "ProjectMilestone"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingInvoice" ADD CONSTRAINT "BillingInvoice_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingInvoice" ADD CONSTRAINT "BillingInvoice_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "ClientProject"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentTransaction" ADD CONSTRAINT "PaymentTransaction_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "BillingInvoice"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KnowledgeSource" ADD CONSTRAINT "KnowledgeSource_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KnowledgeChunk" ADD CONSTRAINT "KnowledgeChunk_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KnowledgeChunk" ADD CONSTRAINT "KnowledgeChunk_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "KnowledgeSource"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MetricSnapshot" ADD CONSTRAINT "MetricSnapshot_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedReport" ADD CONSTRAINT "SharedReport_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SharedReport" ADD CONSTRAINT "SharedReport_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "ClientWorkspace"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdminAuditLog" ADD CONSTRAINT "AdminAuditLog_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RecoveryCode" ADD CONSTRAINT "RecoveryCode_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentLog" ADD CONSTRAINT "ConsentLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentLog" ADD CONSTRAINT "ConsentLog_docVersionId_fkey" FOREIGN KEY ("docVersionId") REFERENCES "LegalDocVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

