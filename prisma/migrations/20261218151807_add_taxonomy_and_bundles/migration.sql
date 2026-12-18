-- CreateEnum
CREATE TYPE "NodeType" AS ENUM ('domain', 'category', 'class', 'atom', 'bundle');

-- CreateEnum
CREATE TYPE "LifecycleStage" AS ENUM ('draft', 'beta', 'active', 'legacy', 'deprecated');

-- CreateEnum
CREATE TYPE "ScaleTier" AS ENUM ('T1_Solo', 'T2_Small', 'T3_Mid', 'T4_Enterprise');

-- CreateEnum
CREATE TYPE "InfraStage" AS ENUM ('I0_Zero', 'I1_Basic', 'I2_CRM', 'I3_Enterprise');

-- CreateEnum
CREATE TYPE "IndexStatus" AS ENUM ('NOINDEX', 'INDEX');

-- CreateTable
CREATE TABLE "Account" (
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
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "TaxonomyNode" (
    "uid" TEXT NOT NULL,
    "primaryParentUid" TEXT,
    "secondaryParentUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "treePath" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "nodeType" "NodeType" NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "semanticSummary" TEXT NOT NULL,
    "synonyms" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "negativeKeywords" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "artifact" TEXT,
    "kpi" TEXT,
    "pricingModel" TEXT NOT NULL DEFAULT 'фикс',
    "tier" TEXT NOT NULL DEFAULT 'M',
    "startPriceRub" INTEGER NOT NULL DEFAULT 25000,
    "allowedFacets" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "prerequisiteUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "upsellUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "versionAdded" TEXT NOT NULL DEFAULT '2026.12',
    "lifecycleStage" "LifecycleStage" NOT NULL DEFAULT 'active',
    "replacedByUid" TEXT,
    "reviewDate" TEXT,
    "seoContentJson" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TaxonomyNode_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE "Bundle" (
    "uid" TEXT NOT NULL,
    "primaryParentUid" TEXT NOT NULL,
    "secondaryParentUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "treePath" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "semanticSummary" TEXT NOT NULL,
    "synonyms" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "negativeKeywords" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "artifact" TEXT NOT NULL,
    "kpi" TEXT NOT NULL,
    "pricingModel" TEXT NOT NULL DEFAULT 'фикс',
    "tier" TEXT NOT NULL DEFAULT 'M',
    "passThroughCost" INTEGER NOT NULL DEFAULT 0,
    "aiValueBase" INTEGER NOT NULL DEFAULT 25000,
    "requiredPrerequisiteUid" TEXT,
    "includesUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "prerequisiteUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "upsellUids" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "allowedFacets" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "clientPrecondition" TEXT NOT NULL,
    "externalCosts" TEXT NOT NULL,
    "retainerUpsellUid" TEXT,
    "pwaRetentionHook" TEXT NOT NULL,
    "lifecycleStage" "LifecycleStage" NOT NULL DEFAULT 'active',
    "replacedByUid" TEXT,
    "versionAdded" TEXT NOT NULL DEFAULT '2026.12',
    "reviewDate" TEXT,
    "seoContentJson" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Bundle_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE "IndustryNode" (
    "uid" TEXT NOT NULL,
    "parentUid" TEXT,
    "level" INTEGER NOT NULL DEFAULT 1,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "facetCode" TEXT NOT NULL,
    "complexityMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.15,
    "checkRange" TEXT,
    "marginRange" TEXT,
    "peakSeason" TEXT,
    "complianceRules" TEXT NOT NULL,
    "mainPain" TEXT NOT NULL,
    "scopeOut" TEXT,
    "routingRule" TEXT,
    "entryBundles" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "aiHookTitle" TEXT,
    "qualifierQuestions" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "IndustryNode_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE "NicheSolutionBridge" (
    "id" TEXT NOT NULL,
    "industryUid" TEXT NOT NULL,
    "bundleUid" TEXT,
    "serviceUid" TEXT,
    "staticH1" TEXT NOT NULL,
    "directAnswerBlock" TEXT NOT NULL,
    "faqJson" JSONB,
    "complianceChecked" BOOLEAN NOT NULL DEFAULT false,
    "indexStatus" "IndexStatus" NOT NULL DEFAULT 'NOINDEX',
    "rolloutBatch" INTEGER NOT NULL DEFAULT 1,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NicheSolutionBridge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "clientName" TEXT,
    "clientPhone" TEXT NOT NULL,
    "clientEmail" TEXT,
    "scaleTier" "ScaleTier" NOT NULL DEFAULT 'T1_Solo',
    "infraStage" "InfraStage" NOT NULL DEFAULT 'I0_Zero',
    "industryUid" TEXT,
    "itemsJson" JSONB NOT NULL,
    "totalAmountRub" INTEGER NOT NULL,
    "attributionJson" JSONB,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

-- CreateIndex
CREATE UNIQUE INDEX "TaxonomyNode_treePath_key" ON "TaxonomyNode"("treePath");

-- CreateIndex
CREATE UNIQUE INDEX "TaxonomyNode_slug_key" ON "TaxonomyNode"("slug");

-- CreateIndex
CREATE INDEX "TaxonomyNode_level_lifecycleStage_idx" ON "TaxonomyNode"("level", "lifecycleStage");

-- CreateIndex
CREATE INDEX "TaxonomyNode_primaryParentUid_idx" ON "TaxonomyNode"("primaryParentUid");

-- CreateIndex
CREATE UNIQUE INDEX "Bundle_treePath_key" ON "Bundle"("treePath");

-- CreateIndex
CREATE UNIQUE INDEX "Bundle_slug_key" ON "Bundle"("slug");

-- CreateIndex
CREATE INDEX "Bundle_lifecycleStage_idx" ON "Bundle"("lifecycleStage");

-- CreateIndex
CREATE UNIQUE INDEX "IndustryNode_slug_key" ON "IndustryNode"("slug");

-- CreateIndex
CREATE INDEX "IndustryNode_level_facetCode_idx" ON "IndustryNode"("level", "facetCode");

-- CreateIndex
CREATE INDEX "NicheSolutionBridge_complianceChecked_indexStatus_rolloutBa_idx" ON "NicheSolutionBridge"("complianceChecked", "indexStatus", "rolloutBatch", "publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "NicheSolutionBridge_industryUid_bundleUid_key" ON "NicheSolutionBridge"("industryUid", "bundleUid");

-- CreateIndex
CREATE UNIQUE INDEX "NicheSolutionBridge_industryUid_serviceUid_key" ON "NicheSolutionBridge"("industryUid", "serviceUid");

-- CreateIndex
CREATE INDEX "Order_status_createdAt_idx" ON "Order"("status", "createdAt");

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NicheSolutionBridge" ADD CONSTRAINT "NicheSolutionBridge_industryUid_fkey" FOREIGN KEY ("industryUid") REFERENCES "IndustryNode"("uid") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NicheSolutionBridge" ADD CONSTRAINT "NicheSolutionBridge_bundleUid_fkey" FOREIGN KEY ("bundleUid") REFERENCES "Bundle"("uid") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NicheSolutionBridge" ADD CONSTRAINT "NicheSolutionBridge_serviceUid_fkey" FOREIGN KEY ("serviceUid") REFERENCES "TaxonomyNode"("uid") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
