-- CreateTable
CREATE TABLE "AppUpdateCheck" (
    "id" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "runtimeVersion" TEXT NOT NULL,
    "updateId" TEXT NOT NULL DEFAULT '',
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "AppUpdateCheck_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AppUpdateCheck_day_idx" ON "AppUpdateCheck"("day");

-- CreateIndex
CREATE UNIQUE INDEX "AppUpdateCheck_day_platform_runtimeVersion_updateId_key" ON "AppUpdateCheck"("day", "platform", "runtimeVersion", "updateId");
