-- CreateEnum
CREATE TYPE "ServiceCategory" AS ENUM ('IDENTITY', 'TRANSPORT', 'CERTIFICATES', 'SCHOLARSHIPS');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('CITIZEN', 'ADMIN');

-- CreateEnum
CREATE TYPE "ReportIssueType" AS ENUM ('FEE_CHANGED', 'DOC_CHANGED', 'BROKEN_LINK', 'OTHER');

-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('OPEN', 'REVIEWED', 'RESOLVED');

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" "ServiceCategory" NOT NULL,
    "titleEn" TEXT NOT NULL,
    "titleTe" TEXT NOT NULL,
    "summaryEn" TEXT NOT NULL,
    "summaryTe" TEXT NOT NULL,
    "officialPortalUrl" TEXT NOT NULL,
    "estimatedTimeEn" TEXT NOT NULL,
    "estimatedTimeTe" TEXT NOT NULL,
    "feesJson" JSONB NOT NULL,
    "decisionTreeJson" JSONB NOT NULL,
    "stepsJson" JSONB NOT NULL,
    "documentsJson" JSONB NOT NULL,
    "rejectionTrapsJson" JSONB NOT NULL,
    "lastVerifiedAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'CITIZEN',
    "preferredLang" TEXT NOT NULL DEFAULT 'en',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "serviceSlug" TEXT NOT NULL,
    "answersJson" JSONB NOT NULL DEFAULT '{}',
    "checkedDocIds" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OutdatedReport" (
    "id" TEXT NOT NULL,
    "serviceSlug" TEXT NOT NULL,
    "issueType" "ReportIssueType" NOT NULL,
    "description" TEXT NOT NULL,
    "reporterEmail" TEXT,
    "status" "ReportStatus" NOT NULL DEFAULT 'OPEN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OutdatedReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Service_slug_key" ON "Service"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "UserProgress_userId_serviceSlug_key" ON "UserProgress"("userId", "serviceSlug");

-- AddForeignKey
ALTER TABLE "UserProgress" ADD CONSTRAINT "UserProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserProgress" ADD CONSTRAINT "UserProgress_serviceSlug_fkey" FOREIGN KEY ("serviceSlug") REFERENCES "Service"("slug") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OutdatedReport" ADD CONSTRAINT "OutdatedReport_serviceSlug_fkey" FOREIGN KEY ("serviceSlug") REFERENCES "Service"("slug") ON DELETE CASCADE ON UPDATE CASCADE;
