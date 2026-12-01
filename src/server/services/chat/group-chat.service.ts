import { hasPermission } from "@/lib/rbac/permissions";
import { recordAudit } from "@/server/audit/audit";
import { prisma, type DbClient } from "@/server/db/prisma";
import { AppError } from "@/server/errors/app-error";
import { enqueue } from "@/server/jobs/queue";
import { can, type Actor } from "@/server/rbac/authorize";
import { notifyUsers } from "@/server/services/dashboard/notifications.service";
import { findGroupInScope } from "@/server/services/groups/shared";
import { organizationOfBranch } from "@/server/services/settings/shared";
import {
  botText,
  notifyStudents,
  type BotLocale,
} from "@/server/services/telegram/student-telegram.service";
import { membershipByToken } from "@/server/services/video/video.service";

/*
 * Group chat (A-170): one thread per group between its teachers (and the
 * office) and its students. Staff write from the group page, students from
 * their personal page. Telegram mirrors it both ways: a staff message reaches
 * every linked chat of the group's students, and a plain message a student
 * sends to the bot lands in the chat of the group they last heard from, or the
 * one they picked with a button.
 */

/*
 * Looking after the chat (A-276). A reader can report a message, hide one
 * student's messages for themself, and take their own message out. Staff who
 * look after the group (its teachers and whoever may edit groups) see the
 * reports on the message and either remove it or keep it. A removed message
 * and a hidden person's messages are simply not sent to the reader, so an app
 * that knows nothing of this still shows the right chat.
 */

/** The chat shows this many latest messages. */
export const CHAT_PAGE = 100;
/** A report's reason is short: one sentence, not an essay. */
export const REPORT_REASON_MAX = 300;
/** Members who still take part: the same set the video links use. */
const CURRENT = ["NEW", "TRIAL", "ACTIVE"] as const;

export interface ChatMessageDto {
  id: string;
  text: string;
  at: string;
  source: "WEB" | "TELEGRAM";
  author: { kind: "STAFF" | "STUDENT"; name: string };
  /** Written by the reader themself. */
  mine: boolean;
  /** What the reader may do with this message (A-276). */
  can: { report: boolean; hide: boolean; remove: boolean };
  /** The reader has reported it and staff have not answered yet. */
  reported: boolean;
  /** Only for staff who look after the group: the reports that wait for them. */
  reports?: { count: number; reasons: string[] };
}

export interface GroupChatDto {
  messages: ChatMessageDto[];
  /** Messages by others since the reader last opened the chat. */
  unread: number;
  /** Messages taken out lately: an open chat drops them (A-276). */
  removed: string[];
  /** Students whose messages the reader hid, to bring them back. */
  hidden: Array<{ id: string; name: string }>;
  /** For staff who look after the group: messages with a report that waits. */
  openReports: number;
}

export interface PortalChatDto extends GroupChatDto {
  teachers: string[];
}

/** Who reads the chat: a staff member, or a student through their membership. */
type Reader =
  { userId: string; membershipId?: undefined } | { membershipId: string; userId?: undefined };

type Row = {
  id: string;
  text: string;
  source: "WEB" | "TELEGRAM";
  createdAt: Date;
  userId: string | null;
  membershipId: string | null;
  user: { fullName: string } | null;
  membership: { student: { fullName: string } } | null;
};

const ROW_INCLUDE = {
  user: { select: { fullName: true } },
  membership: { select: { student: { select: { fullName: true } } } },
} as const;

/** What the reader's view of a message needs beyond the row itself. */
interface View {
  reader: Reader;
  /** May remove anyone's message and sees the reports. */
  moderator: boolean;
  /** Messages the reader reported, still unanswered. */
  reported: ReadonlySet<string>;
  /** Unanswered reports by message, for a moderator. */
  reports: ReadonlyMap<string, string[]>;
}

const PLAIN_VIEW = (reader: Reader): View => ({
  reader,
  moderator: false,
  reported: new Set(),
  reports: new Map(),
});

function isMine(row: Row, reader: Reader): boolean {
  return reader.userId !== undefined
    ? row.userId === reader.userId
    : row.membershipId === reader.membershipId;
}

function toDto(row: Row, view: View): ChatMessageDto {
  const staff = row.userId !== null || row.membershipId === null;
  const mine = isMine(row, view.reader);
  const reasons = view.moderator ? view.reports.get(row.id) : undefined;
  return {
    id: row.id,
    text: row.text,
    at: row.createdAt.toISOString(),
    source: row.source,
    author: staff
      ? { kind: "STAFF", name: row.user?.fullName ?? "" }
      : { kind: "STUDENT", name: row.membership?.student.fullName ?? "" },
    mine,
    can: { report: !mine, hide: !mine && !staff, remove: mine || view.moderator },
    reported: view.reported.has(row.id),
    ...(reasons ? { reports: { count: reasons.length, reasons: reasons.filter(Boolean) } } : {}),
  };
}

/** The reader's own rows in the report and hidden tables. */
const readerKey = (reader: Reader) =>
  reader.userId !== undefined ? { userId: reader.userId } : { membershipId: reader.membershipId };

/** Memberships whose messages the reader hid. */
async function hiddenFor(
  db: DbClient,
  reader: Reader,
  groupId: string,
): Promise<Array<{ id: string; membershipId: string; name: string }>> {
  const rows = await db.groupChatHidden.findMany({
    where: { ...readerKey(reader), hidden: { groupId } },
    select: {
      id: true,
      hiddenMembershipId: true,
      hidden: { select: { student: { select: { fullName: true } } } },
    },
    orderBy: { createdAt: "asc" },
  });
  return rows.map((r) => ({
    id: r.id,
    membershipId: r.hiddenMembershipId,
    name: r.hidden.student.fullName,
  }));
}

/** What a reader never gets: removed messages and those of people they hid. */
function visible(hiddenMembershipIds: string[]) {
  return {
    removedAt: null,
    ...(hiddenMembershipIds.length > 0
      ? {
          // A staff message has no membership; SQL's NOT IN would drop those nulls.
          AND: [{ OR: [{ membershipId: null }, { membershipId: { notIn: hiddenMembershipIds } }] }],
        }
      : {}),
  };
}

/** The latest messages of a group, oldest first; with `after`, only those newer than that message. */
async function loadMessages(
  db: DbClient,
  groupId: string,
  after: string | null,
  hiddenMembershipIds: string[],
): Promise<Row[]> {
  let since: Date | null = null;
  if (after) {
    const anchor = await db.groupChatMessage.findUnique({
      where: { id: after },
      select: { createdAt: true, groupId: true },
    });
    since = anchor && anchor.groupId === groupId ? anchor.createdAt : null;
  }
  const rows = await db.groupChatMessage.findMany({
    where: {
      groupId,
      ...visible(hiddenMembershipIds),
      ...(since ? { createdAt: { gt: since } } : {}),
    },
    include: ROW_INCLUDE,
    orderBy: { createdAt: "desc" },
    take: CHAT_PAGE,
  });
  return rows.reverse();
}

/** Ids of the messages taken out most lately, for a chat that is open. */
async function removedLately(db: DbClient, groupId: string): Promise<string[]> {
  const rows = await db.groupChatMessage.findMany({
    where: { groupId, removedAt: { not: null } },
    select: { id: true },
    orderBy: { removedAt: "desc" },
    take: CHAT_PAGE,
  });
  return rows.map((r) => r.id);
}

/** The reader's unanswered reports among these messages, and for a moderator everyone's. */
async function reportsView(
  db: DbClient,
  reader: Reader,
  moderator: boolean,
  messageIds: string[],
): Promise<View> {
  if (messageIds.length === 0) return { ...PLAIN_VIEW(reader), moderator };
  const rows = await db.groupChatReport.findMany({
    where: {
      messageId: { in: messageIds },
      resolvedAt: null,
      ...(moderator ? {} : readerKey(reader)),
    },
    select: { messageId: true, userId: true, membershipId: true, reason: true },
    orderBy: { createdAt: "asc" },
  });
  const reported = new Set<string>();
  const reports = new Map<string, string[]>();
  for (const r of rows) {
    const own =
      reader.userId !== undefined
        ? r.userId === reader.userId
        : r.membershipId === reader.membershipId;
    if (own) reported.add(r.messageId);
    reports.set(r.messageId, [...(reports.get(r.messageId) ?? []), r.reason ?? ""]);
  }
  return { reader, moderator, reported, reports };
}

/** Staff who look after a group's chat: its teachers, and whoever may edit groups. */
async function isModerator(db: DbClient, actor: Actor, groupId: string): Promise<boolean> {
  if (can(actor, "groups.update")) return true;
  const teaches = await db.groupTeacher.findFirst({
    where: { groupId, userId: actor.userId },
    select: { groupId: true },
  });
  return teaches !== null;
}

/** Messages of the group that carry a report nobody answered. */
function countOpenReports(db: DbClient, groupId: string): Promise<number> {
  return db.groupChatMessage.count({
    where: { groupId, removedAt: null, reports: { some: { resolvedAt: null } } },
  });
}

/* ----- staff ------------------------------------------------------------------------------ */

/** The chat of a group the actor may see. */
export async function getGroupChat(
  actor: Actor,
  groupId: string,
  options: { after?: string | null } = {},
  db: DbClient = prisma,
): Promise<GroupChatDto> {
  await findGroupInScope(db, actor, groupId, {});
  const reader: Reader = { userId: actor.userId };
  const [hidden, moderator, read, removed] = await Promise.all([
    hiddenFor(db, reader, groupId),
    isModerator(db, actor, groupId),
    db.groupChatRead.findUnique({ where: { groupId_userId: { groupId, userId: actor.userId } } }),
    removedLately(db, groupId),
  ]);
  const hiddenIds = hidden.map((h) => h.membershipId);
  const rows = await loadMessages(db, groupId, options.after ?? null, hiddenIds);
  const [view, unread, openReports] = await Promise.all([
    reportsView(
      db,
      reader,
      moderator,
      rows.map((r) => r.id),
    ),
    db.groupChatMessage.count({
      where: {
        groupId,
        ...visible(hiddenIds),
        ...(read ? { createdAt: { gt: read.readAt } } : {}),
        // Students' messages have no userId; SQL's NOT would drop those nulls.
        OR: [{ userId: null }, { userId: { not: actor.userId } }],
      },
    }),
    moderator ? countOpenReports(db, groupId) : 0,
  ]);
  return {
    messages: rows.map((r) => toDto(r, view)),
    unread,
    removed,
    hidden: hidden.map((h) => ({ id: h.id, name: h.name })),
    openReports,
  };
}

/** The actor opened the chat: everything so far counts as read. */
export async function markGroupChatRead(
  actor: Actor,
  groupId: string,
  db: DbClient = prisma,
): Promise<void> {
  await findGroupInScope(db, actor, groupId, {});
  await db.groupChatRead.upsert({
    where: { groupId_userId: { groupId, userId: actor.userId } },
    create: { groupId, userId: actor.userId },
    update: { readAt: new Date() },
  });
}

/** A staff message to the group; every student's linked Telegram chat hears it. */
export async function postGroupMessage(
  actor: Actor,
  groupId: string,
  text: string,
  db: DbClient = prisma,
): Promise<ChatMessageDto> {
  const group = await findGroupInScope(db, actor, groupId, {});
  if (group.status === "ARCHIVED") throw AppError.conflict("errors.groupArchived");
  const row = await db.$transaction(async (tx) => {
    const created = await tx.groupChatMessage.create({
      data: { groupId, userId: actor.userId, text },
      include: ROW_INCLUDE,
    });
    await recordAudit(tx, actor, {
      action: "group.chat",
      entity: "GroupChatMessage",
      entityId: created.id,
      after: { groupId, text },
      branchId: group.branchId,
    });
    const members = await tx.groupMembership.findMany({
      where: { groupId, status: { in: [...CURRENT] } },
      select: { studentId: true },
    });
    const studentIds = [...new Set(members.map((m) => m.studentId))];
    if (studentIds.length > 0) {
      await notifyStudents(tx, {
        studentIds,
        kind: "chatMessage",
        refKey: `chat:${created.id}`,
        values: { group: group.name, from: actor.fullName, text },
      });
      // A plain reply in Telegram now goes back to this group's chat.
      await tx.studentTelegramChat.updateMany({
        where: { studentId: { in: studentIds } },
        data: { chatGroupId: groupId },
      });
    }
    await tx.groupChatRead.upsert({
      where: { groupId_userId: { groupId, userId: actor.userId } },
      create: { groupId, userId: actor.userId },
      update: { readAt: new Date() },
    });
    return created;
  });
  return toDto(row, {
    ...PLAIN_VIEW({ userId: actor.userId }),
    moderator: await isModerator(db, actor, groupId),
  });
}

/* ----- students --------------------------------------------------------------------------- */

async function teacherNames(db: DbClient, groupId: string): Promise<string[]> {
  const rows = await db.groupTeacher.findMany({
    where: { groupId },
    select: { user: { select: { fullName: true } } },
    orderBy: { role: "asc" },
  });
  return rows.map((r) => r.user.fullName);
}

/** The chat as the student's link shows it; null for a dead link. */
export async function getPortalChat(
  token: string,
  options: { after?: string | null } = {},
  db: DbClient = prisma,
): Promise<PortalChatDto | null> {
  const membership = await membershipByToken(db, token);
  if (!membership) return null;
  const reader: Reader = { membershipId: membership.id };
  const hidden = await hiddenFor(db, reader, membership.groupId);
  const hiddenIds = hidden.map((h) => h.membershipId);
  const [rows, teachers, readAt, removed] = await Promise.all([
    loadMessages(db, membership.groupId, options.after ?? null, hiddenIds),
    teacherNames(db, membership.groupId),
    db.groupMembership
      .findUnique({ where: { id: membership.id }, select: { chatReadAt: true } })
      .then((m) => m?.chatReadAt ?? null),
    removedLately(db, membership.groupId),
  ]);
  const [view, unread] = await Promise.all([
    reportsView(
      db,
      reader,
      false,
      rows.map((r) => r.id),
    ),
    db.groupChatMessage.count({
      where: {
        groupId: membership.groupId,
        ...visible(hiddenIds),
        ...(readAt ? { createdAt: { gt: readAt } } : {}),
        OR: [{ membershipId: null }, { membershipId: { not: membership.id } }],
      },
    }),
  ]);
  return {
    messages: rows.map((r) => toDto(r, view)),
    unread,
    removed,
    hidden: hidden.map((h) => ({ id: h.id, name: h.name })),
    openReports: 0,
    teachers,
  };
}

/** The student opened the chat. */
export async function markPortalChatRead(
  token: string,
  db: DbClient = prisma,
): Promise<{ ok: true } | null> {
  const membership = await membershipByToken(db, token);
  if (!membership) return null;
  await db.groupMembership.update({
    where: { id: membership.id },
    data: { chatReadAt: new Date() },
  });
  return { ok: true };
}

/**
 * Tells the group's teachers in Telegram (those who are bot recipients) that a
 * student wrote. Staff texts are in Uzbek, like the other staff notifications.
 */
async function notifyTeachers(
  tx: DbClient,
  input: { groupId: string; groupName: string; branchId: string; student: string; text: string },
  messageId: string,
): Promise<number> {
  const teachers = await tx.groupTeacher.findMany({
    where: { groupId: input.groupId, user: { botRecipient: { isNot: null } } },
    select: { user: { select: { botRecipient: { select: { chatId: true } } } } },
  });
  if (teachers.length === 0) return 0;
  const organizationId = await organizationOfBranch(tx, input.branchId);
  const text = botText("uz", "chatFromStudent", {
    group: input.groupName,
    student: input.student,
    text: input.text,
  });
  let queued = 0;
  for (const t of teachers) {
    const chatId = t.user.botRecipient?.chatId;
    if (!chatId) continue;
    const id = await enqueue(tx, {
      type: "telegram.send",
      payload: { organizationId, chatId, text },
      uniqueKey: `tg:chat-staff:${messageId}:${chatId}`,
    });
    if (id) queued += 1;
  }
  return queued;
}

async function createStudentMessage(
  db: DbClient,
  membership: {
    id: string;
    groupId: string;
    group: { name: string; branchId: string };
    student: { fullName: string };
  },
  text: string,
  source: "WEB" | "TELEGRAM",
): Promise<Row> {
  return db.$transaction(async (tx) => {
    const created = await tx.groupChatMessage.create({
      data: { groupId: membership.groupId, membershipId: membership.id, text, source },
      include: ROW_INCLUDE,
    });
    await tx.groupMembership.update({
      where: { id: membership.id },
      data: { chatReadAt: new Date() },
    });
    await recordAudit(tx, null, {
      action: "group.chat.student",
      entity: "GroupChatMessage",
      entityId: created.id,
      after: { groupId: membership.groupId, membershipId: membership.id, source },
      branchId: membership.group.branchId,
      organizationId: await organizationOfBranch(tx, membership.group.branchId),
    });
    await notifyTeachers(
      tx,
      {
        groupId: membership.groupId,
        groupName: membership.group.name,
        branchId: membership.group.branchId,
        student: membership.student.fullName,
        text,
      },
      created.id,
    );
    return created;
  });
}

/** A student's message from their page. */
export async function postPortalMessage(
  token: string,
  text: string,
  db: DbClient = prisma,
): Promise<ChatMessageDto | null> {
  const membership = await membershipByToken(db, token);
  if (!membership) return null;
  const row = await createStudentMessage(db, membership, text, "WEB");
  return toDto(row, PLAIN_VIEW({ membershipId: membership.id }));
}

/* ----- looking after the chat (A-276) ---------------------------------------------------- */

/** The place an action happens in: the group, and who acts there. */
interface Seat {
  reader: Reader;
  /** The staff member, for the action log; null for a student. */
  actor: Actor | null;
  /** The name staff are told when this reader reports something. */
  name: string;
  moderator: boolean;
  group: { id: string; name: string; branchId: string };
}

async function staffSeat(db: DbClient, actor: Actor, groupId: string): Promise<Seat> {
  const group = await findGroupInScope(db, actor, groupId, {});
  return {
    reader: { userId: actor.userId },
    actor,
    name: actor.fullName,
    moderator: await isModerator(db, actor, groupId),
    group: { id: group.id, name: group.name, branchId: group.branchId },
  };
}

async function studentSeat(db: DbClient, token: string): Promise<Seat | null> {
  const membership = await membershipByToken(db, token);
  if (!membership) return null;
  return {
    reader: { membershipId: membership.id },
    actor: null,
    name: membership.student.fullName,
    moderator: false,
    group: {
      id: membership.groupId,
      name: membership.group.name,
      branchId: membership.group.branchId,
    },
  };
}

/** A message of the seat's group that is still in the chat. */
async function messageInChat(db: DbClient, seat: Seat, messageId: string) {
  const message = await db.groupChatMessage.findUnique({
    where: { id: messageId },
    select: { id: true, groupId: true, userId: true, membershipId: true, removedAt: true },
  });
  if (!message || message.groupId !== seat.group.id || message.removedAt) {
    throw AppError.notFound();
  }
  return message;
}

function ownMessage(
  message: { userId: string | null; membershipId: string | null },
  reader: Reader,
): boolean {
  return reader.userId !== undefined
    ? message.userId === reader.userId
    : message.membershipId === reader.membershipId;
}

async function audit(
  tx: DbClient,
  seat: Seat,
  input: { action: string; entityId: string; after: Record<string, unknown> },
): Promise<void> {
  await recordAudit(tx, seat.actor, {
    action: input.action,
    entity: "GroupChatMessage",
    entityId: input.entityId,
    after: { groupId: seat.group.id, ...readerKey(seat.reader), ...input.after },
    branchId: seat.group.branchId,
    ...(seat.actor ? {} : { organizationId: await organizationOfBranch(tx, seat.group.branchId) }),
  });
}

/**
 * Tells the staff who look after the group that a message was reported: those
 * who may edit groups in the branch, and the group's own teachers. The first
 * report of a message tells them; later ones only add to its count.
 */
async function tellModerators(tx: DbClient, seat: Seat): Promise<void> {
  const notice = {
    kind: "CHAT_REPORT" as const,
    params: { group: seat.group.name, name: seat.name },
    href: `/groups/${seat.group.id}?tab=chat`,
  };
  await notifyUsers(tx, {
    ...notice,
    branchId: seat.group.branchId,
    permission: "groups.update",
    excludeUserId: seat.reader.userId ?? null,
  });
  const teachers = await tx.groupTeacher.findMany({
    where: {
      groupId: seat.group.id,
      user: { isArchived: false },
      ...(seat.reader.userId !== undefined ? { userId: { not: seat.reader.userId } } : {}),
    },
    select: {
      userId: true,
      user: {
        select: { roles: { select: { role: { select: { permissions: true, isActive: true } } } } },
      },
    },
  });
  const direct = teachers.filter((t) => {
    const grants = t.user.roles.filter((r) => r.role.isActive).flatMap((r) => r.role.permissions);
    return !hasPermission(grants, "groups.update");
  });
  if (direct.length > 0) {
    await tx.notification.createMany({
      data: direct.map((t) => ({
        userId: t.userId,
        kind: notice.kind,
        params: notice.params,
        href: notice.href,
        branchId: seat.group.branchId,
      })),
    });
  }
}

async function report(db: DbClient, seat: Seat, messageId: string, reason: string | null) {
  await db.$transaction(async (tx) => {
    const message = await messageInChat(tx, seat, messageId);
    if (ownMessage(message, seat.reader)) throw AppError.conflict("errors.chatOwnMessage");
    const mine = await tx.groupChatReport.findFirst({
      where: { messageId, ...readerKey(seat.reader) },
      select: { id: true, resolvedAt: true },
    });
    // Reported once already: said again it changes nothing, answered or not.
    if (mine) return;
    const waiting = await tx.groupChatReport.count({ where: { messageId, resolvedAt: null } });
    await tx.groupChatReport.create({
      data: { messageId, ...readerKey(seat.reader), reason: reason || null },
    });
    await audit(tx, seat, { action: "group.chat.report", entityId: messageId, after: { reason } });
    if (waiting === 0) await tellModerators(tx, seat);
  });
}

async function hide(db: DbClient, seat: Seat, messageId: string) {
  const message = await messageInChat(db, seat, messageId);
  if (ownMessage(message, seat.reader)) throw AppError.conflict("errors.chatOwnMessage");
  // Staff write for the centre: their messages can be reported, not hidden.
  if (!message.membershipId) throw AppError.conflict("errors.chatStaffMessage");
  const hiddenMembershipId = message.membershipId;
  const already = await db.groupChatHidden.findFirst({
    where: { ...readerKey(seat.reader), hiddenMembershipId },
    select: { id: true },
  });
  if (already) return;
  await db.groupChatHidden.create({ data: { ...readerKey(seat.reader), hiddenMembershipId } });
}

async function show(db: DbClient, seat: Seat, hiddenId: string) {
  await db.groupChatHidden.deleteMany({
    where: { id: hiddenId, ...readerKey(seat.reader), hidden: { groupId: seat.group.id } },
  });
}

/** Answers every waiting report of a message; returns how many there were. */
async function answerReports(tx: DbClient, seat: Seat, messageId: string): Promise<number> {
  const done = await tx.groupChatReport.updateMany({
    where: { messageId, resolvedAt: null },
    data: { resolvedAt: new Date(), resolvedById: seat.reader.userId ?? null },
  });
  return done.count;
}

async function remove(db: DbClient, seat: Seat, messageId: string) {
  await db.$transaction(async (tx) => {
    const message = await messageInChat(tx, seat, messageId);
    const own = ownMessage(message, seat.reader);
    if (!own && !seat.moderator) throw AppError.forbidden();
    await tx.groupChatMessage.update({
      where: { id: messageId },
      data: { removedAt: new Date(), removedById: seat.reader.userId ?? null },
    });
    const reports = await answerReports(tx, seat, messageId);
    await audit(tx, seat, {
      action: "group.chat.remove",
      entityId: messageId,
      after: { own, reports },
    });
  });
}

/** A reader says a message should not be in the chat. */
export async function reportGroupMessage(
  actor: Actor,
  groupId: string,
  messageId: string,
  reason: string | null,
  db: DbClient = prisma,
): Promise<void> {
  await report(db, await staffSeat(db, actor, groupId), messageId, reason);
}

/** The reader stops seeing the messages of the student who wrote this one. */
export async function hideGroupAuthor(
  actor: Actor,
  groupId: string,
  messageId: string,
  db: DbClient = prisma,
): Promise<void> {
  await hide(db, await staffSeat(db, actor, groupId), messageId);
}

/** Brings a hidden student's messages back; `hiddenId` comes from the chat's `hidden` list. */
export async function showGroupAuthor(
  actor: Actor,
  groupId: string,
  hiddenId: string,
  db: DbClient = prisma,
): Promise<void> {
  await show(db, await staffSeat(db, actor, groupId), hiddenId);
}

/** Takes a message out of the chat: one's own, or anyone's for staff who look after the group. */
export async function removeGroupMessage(
  actor: Actor,
  groupId: string,
  messageId: string,
  db: DbClient = prisma,
): Promise<void> {
  await remove(db, await staffSeat(db, actor, groupId), messageId);
}

/** Staff looked at a reported message and leave it in the chat. */
export async function keepGroupMessage(
  actor: Actor,
  groupId: string,
  messageId: string,
  db: DbClient = prisma,
): Promise<void> {
  const seat = await staffSeat(db, actor, groupId);
  if (!seat.moderator) throw AppError.forbidden();
  await db.$transaction(async (tx) => {
    await messageInChat(tx, seat, messageId);
    const reports = await answerReports(tx, seat, messageId);
    if (reports > 0) {
      await audit(tx, seat, { action: "group.chat.keep", entityId: messageId, after: { reports } });
    }
  });
}

/** The same four from a student's link; each answers null for a dead link. */
export async function reportPortalMessage(
  token: string,
  messageId: string,
  reason: string | null,
  db: DbClient = prisma,
): Promise<{ ok: true } | null> {
  const seat = await studentSeat(db, token);
  if (!seat) return null;
  await report(db, seat, messageId, reason);
  return { ok: true };
}

export async function hidePortalAuthor(
  token: string,
  messageId: string,
  db: DbClient = prisma,
): Promise<{ ok: true } | null> {
  const seat = await studentSeat(db, token);
  if (!seat) return null;
  await hide(db, seat, messageId);
  return { ok: true };
}

export async function showPortalAuthor(
  token: string,
  hiddenId: string,
  db: DbClient = prisma,
): Promise<{ ok: true } | null> {
  const seat = await studentSeat(db, token);
  if (!seat) return null;
  await show(db, seat, hiddenId);
  return { ok: true };
}

export async function removePortalMessage(
  token: string,
  messageId: string,
  db: DbClient = prisma,
): Promise<{ ok: true } | null> {
  const seat = await studentSeat(db, token);
  if (!seat) return null;
  await remove(db, seat, messageId);
  return { ok: true };
}

/* ----- the Telegram side ------------------------------------------------------------------ */

export interface ChatBotReply {
  text: string;
  /** Group names to offer as buttons when the student has to pick a chat. */
  pick: string[] | null;
}

/** "💬 Name" from the pick keyboard, or a bare group name, matched without case. */
function pickedGroup<T extends { group: { name: string } }>(text: string, options: T[]): T | null {
  const wanted = text
    .replace(/^💬\s*/u, "")
    .trim()
    .toLowerCase();
  if (!wanted) return null;
  return options.find((m) => m.group.name.trim().toLowerCase() === wanted) ?? null;
}

/**
 * A plain message from a linked Telegram chat, after the bot's own commands:
 * posts it into the student's group chat, or asks which group when the student
 * is in several and none has spoken yet. Null when the student has no group
 * with a chat, so the caller falls back to the menu hint.
 */
export async function chatFromTelegram(
  db: DbClient,
  input: {
    chatId: string;
    studentId: string;
    /** The centre whose bot received the message; null for the shared bot. */
    organizationId: string | null;
    locale: BotLocale;
    text: string;
  },
): Promise<ChatBotReply | null> {
  const memberships = await db.groupMembership.findMany({
    where: {
      studentId: input.studentId,
      status: { in: [...CURRENT] },
      group: {
        status: { not: "ARCHIVED" },
        ...(input.organizationId ? { branch: { organizationId: input.organizationId } } : {}),
      },
    },
    select: {
      id: true,
      groupId: true,
      group: { select: { name: true, branchId: true } },
      student: { select: { fullName: true } },
    },
    // Oldest group first; the name breaks ties, so the buttons keep one order.
    orderBy: [{ joinedAt: "asc" }, { group: { name: "asc" } }],
  });
  if (memberships.length === 0) return null;
  const chat = await db.studentTelegramChat.findUnique({
    where: { chatId: input.chatId },
    select: { chatGroupId: true },
  });
  const picked = memberships.length > 1 ? pickedGroup(input.text, memberships) : null;
  if (picked) {
    await db.studentTelegramChat.update({
      where: { chatId: input.chatId },
      data: { chatGroupId: picked.groupId },
    });
    return { text: botText(input.locale, "chatPicked", { group: picked.group.name }), pick: null };
  }
  const target =
    memberships.length === 1
      ? memberships[0]!
      : (memberships.find((m) => m.groupId === chat?.chatGroupId) ?? null);
  if (!target) {
    return {
      text: botText(input.locale, "chatPick"),
      pick: memberships.map((m) => `💬 ${m.group.name}`),
    };
  }
  if (chat?.chatGroupId !== target.groupId) {
    await db.studentTelegramChat.update({
      where: { chatId: input.chatId },
      data: { chatGroupId: target.groupId },
    });
  }
  await createStudentMessage(db, target, input.text, "TELEGRAM");
  return { text: botText(input.locale, "chatSent", { group: target.group.name }), pick: null };
}
