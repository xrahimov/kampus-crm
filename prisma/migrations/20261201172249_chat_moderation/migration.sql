-- AlterTable
ALTER TABLE "GroupChatMessage" ADD COLUMN     "removedAt" TIMESTAMP(3),
ADD COLUMN     "removedById" TEXT;

-- CreateTable
CREATE TABLE "GroupChatReport" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "userId" TEXT,
    "membershipId" TEXT,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    "resolvedById" TEXT,

    CONSTRAINT "GroupChatReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GroupChatHidden" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "membershipId" TEXT,
    "hiddenMembershipId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GroupChatHidden_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "GroupChatReport_messageId_resolvedAt_idx" ON "GroupChatReport"("messageId", "resolvedAt");

-- CreateIndex
CREATE UNIQUE INDEX "GroupChatReport_messageId_userId_key" ON "GroupChatReport"("messageId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "GroupChatReport_messageId_membershipId_key" ON "GroupChatReport"("messageId", "membershipId");

-- CreateIndex
CREATE UNIQUE INDEX "GroupChatHidden_userId_hiddenMembershipId_key" ON "GroupChatHidden"("userId", "hiddenMembershipId");

-- CreateIndex
CREATE UNIQUE INDEX "GroupChatHidden_membershipId_hiddenMembershipId_key" ON "GroupChatHidden"("membershipId", "hiddenMembershipId");

-- AddForeignKey
ALTER TABLE "GroupChatReport" ADD CONSTRAINT "GroupChatReport_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "GroupChatMessage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GroupChatHidden" ADD CONSTRAINT "GroupChatHidden_hiddenMembershipId_fkey" FOREIGN KEY ("hiddenMembershipId") REFERENCES "GroupMembership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
