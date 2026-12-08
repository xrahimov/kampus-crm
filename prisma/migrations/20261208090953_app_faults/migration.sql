-- CreateTable
CREATE TABLE "AppFault" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "happenedAt" TIMESTAMP(3) NOT NULL,
    "kind" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "stack" TEXT,
    "signature" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "screen" TEXT,
    "platform" TEXT NOT NULL,
    "osVersion" TEXT,
    "device" TEXT,
    "appVersion" TEXT NOT NULL,
    "appBuild" TEXT,
    "appUpdate" TEXT,
    "locale" TEXT,
    "userId" TEXT,
    "studentAccountId" TEXT,
    "organizationId" TEXT,

    CONSTRAINT "AppFault_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AppFault_signature_happenedAt_idx" ON "AppFault"("signature", "happenedAt");

-- CreateIndex
CREATE INDEX "AppFault_happenedAt_idx" ON "AppFault"("happenedAt");
