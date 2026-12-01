/**
 * Looking after the group chat (A-276) against the real database: a reader
 * reports a message and the group's teacher is told once; a student hides a
 * classmate for themself and brings them back; an author removes their own
 * message and a teacher anyone's; a reported message is kept or removed; and
 * who may not do which of these.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { DEFAULT_ROLE_PERMISSIONS } from "@/lib/rbac/default-roles";
import { prisma } from "@/server/db/prisma";
import type { Actor } from "@/server/rbac/authorize";
import {
  getGroupChat,
  getPortalChat,
  hideGroupAuthor,
  hidePortalAuthor,
  keepGroupMessage,
  postGroupMessage,
  postPortalMessage,
  removeGroupMessage,
  removePortalMessage,
  reportGroupMessage,
  reportPortalMessage,
  showPortalAuthor,
} from "@/server/services/chat/group-chat.service";
import { createGroup } from "@/server/services/groups/groups.service";
import { createBranch } from "@/server/services/settings/branches.service";
import { createCourse } from "@/server/services/settings/courses.service";
import { createStudent } from "@/server/services/students/students.service";
import { listStudentLinks } from "@/server/services/video/video.service";

import { DEMO_ORG_ID, demoBranchIds } from "./support/tenant";

const RUN = String(Date.now() % 100_000).padStart(5, "0");
const TAG = `gk${RUN}`;
const iso = (d: Date) => d.toISOString().slice(0, 10);
const shift = (n: number) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};

const ceo: Actor = {
  userId: "",
  fullName: "CEO",
  roles: ["CEO"],
  permissions: ["*"],
  organizationId: DEMO_ORG_ID,
  branchIds: [],
  activeBranchId: null,
};
const teacher: Actor = {
  ...ceo,
  fullName: `${TAG} Teacher`,
  roles: ["TEACHER"],
  permissions: [...DEFAULT_ROLE_PERMISSIONS.TEACHER],
};
/** Sees the group and its chat but neither teaches it nor may edit groups. */
const viewer: Actor = {
  ...ceo,
  fullName: `${TAG} Viewer`,
  roles: ["CASHIER"],
  permissions: ["groups.view"],
};

let branchId: string;
let groupId: string;
let groupName: string;
const students: Array<{ name: string; token: string; membershipId: string }> = [];

const notices = (userId: string) =>
  prisma.notification.findMany({ where: { userId, kind: "CHAT_REPORT" } });
const texts = (chat: { messages: Array<{ text: string }> }) => chat.messages.map((m) => m.text);

beforeAll(async () => {
  const [user, teacherUser, viewerUser] = await Promise.all(
    ["CEO", "Teacher", "Viewer"].map((name, i) =>
      prisma.user.create({
        data: {
          phone: `+99896${RUN}7${i}`,
          fullName: `${TAG} ${name}`,
          passwordHash: "x",
          organizationId: DEMO_ORG_ID,
        },
      }),
    ),
  );
  ceo.userId = user!.id;
  teacher.userId = teacherUser!.id;
  viewer.userId = viewerUser!.id;
  branchId = (await createBranch(ceo, { name: `${TAG} Branch`, isActive: true })).id;
  ceo.branchIds = await demoBranchIds();
  ceo.activeBranchId = branchId;
  for (const actor of [teacher, viewer]) {
    actor.branchIds = [branchId];
    actor.activeBranchId = branchId;
  }
  const teacherRole = await prisma.role.findUniqueOrThrow({ where: { code: "TEACHER" } });
  await prisma.userRole.create({ data: { userId: teacher.userId, roleId: teacherRole.id } });
  await prisma.userBranch.createMany({
    data: [teacher.userId, viewer.userId].map((userId) => ({ userId, branchId })),
  });
  const courseId = (
    await createCourse(ceo, {
      branchId,
      name: `${TAG} Course`,
      description: undefined,
      price: 100_000,
      durationMonths: 2,
      gradingSystemId: null,
      color: null,
    })
  ).id;
  groupName = `${TAG} Group`;
  groupId = (
    await createGroup(ceo, {
      branchId,
      name: groupName,
      courseId,
      gradingSystemId: null,
      weekdayPattern: "CUSTOM",
      slots: [1, 3, 5].map((weekday) => ({
        weekday,
        startTime: "10:00",
        endTime: "10:45",
        roomId: null,
      })),
      teachers: [{ userId: teacher.userId, role: "MAIN", shareType: "PERCENT", shareValue: 0 }],
      startDate: shift(-7),
      endDate: null,
      status: "ACTIVE",
    })
  ).id;
  for (const [i, name] of ["Anvar", "Bahor"].entries()) {
    const fullName = `${TAG} ${name}`;
    const student = await createStudent(ceo, {
      branchId,
      fullName,
      phone: `+99896${RUN}8${i}`,
      birthDate: null,
      gender: "FEMALE",
      photoUrl: null,
      password: null,
      sourceId: null,
      schoolId: null,
      note: null,
      membership: { groupId, joinedAt: shift(-7), customPrice: null, note: null, status: "ACTIVE" },
    });
    await listStudentLinks(ceo, groupId);
    const membership = await prisma.groupMembership.findFirstOrThrow({
      where: { groupId, studentId: student.id },
      select: { id: true, videoToken: true },
    });
    students.push({ name: fullName, token: membership.videoToken!, membershipId: membership.id });
  }
});

afterAll(async () => {
  if (!branchId) return;
  await prisma.notification.deleteMany({
    where: { userId: { in: [ceo.userId, teacher.userId, viewer.userId] } },
  });
  await prisma.group.updateMany({ where: { branchId }, data: { status: "ARCHIVED" } });
  await prisma.$disconnect();
});

describe("looking after the group chat", () => {
  it("says what each reader may do with a message", async () => {
    const [anvar, bahor] = students;
    await postGroupMessage(teacher, groupId, "Welcome");
    await postPortalMessage(anvar!.token, "Hello from Anvar");

    const forBahor = (await getPortalChat(bahor!.token))!;
    expect(forBahor.messages.map((m) => m.can)).toEqual([
      // A teacher's message can be reported, not hidden.
      { report: true, hide: false, remove: false },
      { report: true, hide: true, remove: false },
    ]);
    const forAnvar = (await getPortalChat(anvar!.token))!;
    expect(forAnvar.messages[1]!.can).toEqual({ report: false, hide: false, remove: true });
    // The teacher looks after the group: anyone's message can go.
    const forTeacher = await getGroupChat(teacher, groupId);
    expect(forTeacher.messages.map((m) => m.can.remove)).toEqual([true, true]);
    const forViewer = await getGroupChat(viewer, groupId);
    expect(forViewer.messages.map((m) => m.can.remove)).toEqual([false, false]);
    expect(forViewer.openReports).toBe(0);
  });

  it("a report tells the group's teacher once, shows on the message and can be answered by keeping it", async () => {
    const [anvar, bahor] = students;
    const target = (await getPortalChat(bahor!.token))!.messages.find(
      (m) => m.text === "Hello from Anvar",
    )!;
    await expect(reportPortalMessage(anvar!.token, target.id, null)).rejects.toMatchObject({
      code: "CONFLICT",
      message: "errors.chatOwnMessage",
    });

    expect(await reportPortalMessage(bahor!.token, target.id, "Rude words")).toEqual({ ok: true });
    // Said twice it stays one report and one notice.
    await reportPortalMessage(bahor!.token, target.id, "Again");
    await reportGroupMessage(viewer, groupId, target.id, null);
    expect(await prisma.groupChatReport.count({ where: { messageId: target.id } })).toBe(2);
    const told = await notices(teacher.userId);
    expect(told).toHaveLength(1);
    expect(told[0]).toMatchObject({
      params: { group: groupName, name: bahor!.name },
      href: `/groups/${groupId}?tab=chat`,
    });
    // The one who only reads the chat is not told.
    expect(await notices(viewer.userId)).toHaveLength(0);

    const forBahor = (await getPortalChat(bahor!.token))!.messages.find((m) => m.id === target.id)!;
    expect(forBahor.reported).toBe(true);
    expect(forBahor.reports).toBeUndefined();
    const forTeacher = await getGroupChat(teacher, groupId);
    expect(forTeacher.openReports).toBe(1);
    expect(forTeacher.messages.find((m) => m.id === target.id)!.reports).toEqual({
      count: 2,
      reasons: ["Rude words"],
    });
    // Someone who does not look after the group sees their own report only.
    const forViewer = await getGroupChat(viewer, groupId);
    expect(forViewer.openReports).toBe(0);
    expect(forViewer.messages.find((m) => m.id === target.id)).toMatchObject({ reported: true });
    expect(forViewer.messages.find((m) => m.id === target.id)!.reports).toBeUndefined();

    await expect(keepGroupMessage(viewer, groupId, target.id)).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
    await keepGroupMessage(teacher, groupId, target.id);
    const kept = await getGroupChat(teacher, groupId);
    expect(kept.openReports).toBe(0);
    expect(kept.messages.find((m) => m.id === target.id)!.reports).toBeUndefined();
    expect(texts(kept)).toContain("Hello from Anvar");
    const log = await prisma.auditLog.findMany({
      where: {
        entity: "GroupChatMessage",
        entityId: target.id,
        action: { not: "group.chat.student" },
      },
      select: { action: true },
    });
    expect(log.map((l) => l.action).sort()).toEqual([
      "group.chat.keep",
      "group.chat.report",
      "group.chat.report",
    ]);
  });

  it("hides a classmate's messages for one reader only and brings them back", async () => {
    const [anvar, bahor] = students;
    const chat = (await getPortalChat(bahor!.token))!;
    const fromTeacher = chat.messages.find((m) => m.text === "Welcome")!;
    const fromAnvar = chat.messages.find((m) => m.text === "Hello from Anvar")!;
    await expect(hidePortalAuthor(bahor!.token, fromTeacher.id)).rejects.toMatchObject({
      code: "CONFLICT",
      message: "errors.chatStaffMessage",
    });

    await hidePortalAuthor(bahor!.token, fromAnvar.id);
    await hidePortalAuthor(bahor!.token, fromAnvar.id);
    await postPortalMessage(anvar!.token, "Anvar again");
    const hiddenChat = (await getPortalChat(bahor!.token))!;
    expect(texts(hiddenChat)).toEqual(["Welcome"]);
    expect(hiddenChat.unread).toBe(1);
    expect(hiddenChat.hidden).toEqual([{ id: expect.any(String), name: anvar!.name }]);
    // Everyone else still reads Anvar.
    expect(texts((await getPortalChat(anvar!.token))!)).toContain("Anvar again");
    expect(texts(await getGroupChat(teacher, groupId))).toContain("Anvar again");

    // Staff can hide a student for themselves too.
    await hideGroupAuthor(viewer, groupId, fromAnvar.id);
    expect(texts(await getGroupChat(viewer, groupId))).toEqual(["Welcome"]);

    // Another student's row cannot be used to bring them back.
    await showPortalAuthor(anvar!.token, hiddenChat.hidden[0]!.id);
    expect((await getPortalChat(bahor!.token))!.hidden).toHaveLength(1);
    await showPortalAuthor(bahor!.token, hiddenChat.hidden[0]!.id);
    const shown = (await getPortalChat(bahor!.token))!;
    expect(shown.hidden).toEqual([]);
    expect(texts(shown)).toEqual(["Welcome", "Hello from Anvar", "Anvar again"]);
  });

  it("an author removes their own message, a teacher anyone's, and a removal answers its reports", async () => {
    const [anvar, bahor] = students;
    const chat = (await getPortalChat(bahor!.token))!;
    const again = chat.messages.find((m) => m.text === "Anvar again")!;
    const first = chat.messages.find((m) => m.text === "Hello from Anvar")!;
    await expect(removePortalMessage(bahor!.token, again.id)).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
    await expect(removeGroupMessage(viewer, groupId, again.id)).rejects.toMatchObject({
      code: "FORBIDDEN",
    });

    expect(await removePortalMessage(anvar!.token, again.id)).toEqual({ ok: true });
    const afterOwn = (await getPortalChat(bahor!.token))!;
    expect(texts(afterOwn)).toEqual(["Welcome", "Hello from Anvar"]);
    expect(afterOwn.removed).toContain(again.id);
    // Gone is gone: it can be neither reported nor removed again.
    await expect(reportPortalMessage(bahor!.token, again.id, null)).rejects.toMatchObject({
      code: "NOT_FOUND",
    });

    const mine = await postPortalMessage(bahor!.token, "Bahor writes");
    await reportPortalMessage(anvar!.token, mine!.id, "Spam");
    expect((await getGroupChat(teacher, groupId)).openReports).toBe(1);
    await removeGroupMessage(teacher, groupId, mine!.id);
    await removeGroupMessage(teacher, groupId, first.id);
    const after = await getGroupChat(teacher, groupId);
    expect(texts(after)).toEqual(["Welcome"]);
    expect(after.openReports).toBe(0);
    expect(after.removed).toEqual(expect.arrayContaining([again.id, mine!.id, first.id]));
    const row = await prisma.groupChatMessage.findUniqueOrThrow({ where: { id: mine!.id } });
    expect(row.removedById).toBe(teacher.userId);
    expect(row.text).toBe("Bahor writes");
    // A message of another group is not found through this one.
    await expect(reportGroupMessage(ceo, groupId, "nope", null)).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });

  it("answers null for a dead link", async () => {
    expect(await reportPortalMessage("no-such-link", "x", null)).toBeNull();
    expect(await hidePortalAuthor("no-such-link", "x")).toBeNull();
    expect(await showPortalAuthor("no-such-link", "x")).toBeNull();
    expect(await removePortalMessage("no-such-link", "x")).toBeNull();
  });
});
