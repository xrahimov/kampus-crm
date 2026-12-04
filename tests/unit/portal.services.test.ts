/**
 * The student portal behind a membership's personal link: what one student
 * sees (their own marks, money and results) and what they never see.
 * Rows carry a run-specific tag and are removed at the end.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { DEFAULT_ROLE_PERMISSIONS } from "@/lib/rbac/default-roles";
import { prisma } from "@/server/db/prisma";
import type { Actor } from "@/server/rbac/authorize";
import { createGroup } from "@/server/services/groups/groups.service";
import { lessonsNotOver } from "@/server/services/groups/shared";
import { addMember } from "@/server/services/groups/memberships.service";
import { getPortal } from "@/server/services/portal/portal.service";
import { createBranch } from "@/server/services/settings/branches.service";
import { createCourse } from "@/server/services/settings/courses.service";
import { getMonthGrid, updateLesson } from "@/server/services/groups/lessons.service";
import {
  listLessonRatings,
  ratePortalLesson,
} from "@/server/services/portal/lesson-rating.service";
import { listStudentLinks } from "@/server/services/video/video.service";
import { DEMO_ORG_ID, demoBranchIds } from "./support/tenant";

const RUN = String(Date.now() % 100_000).padStart(5, "0");
const TAG = `p${RUN}`;
const phone = (n: number) => `+99895${RUN}${String(n).padStart(2, "0")}`;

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
  userId: "",
  fullName: "Teacher",
  roles: ["TEACHER"],
  permissions: [...DEFAULT_ROLE_PERMISSIONS.TEACHER],
  organizationId: DEMO_ORG_ID,
  branchIds: [],
  activeBranchId: null,
};

let branchId: string;
let groupId: string;
let membershipOne: string;
let membershipTwo: string;
let tokenOne: string;
let firstLessonId: string;
let secondLessonId: string;

beforeAll(async () => {
  const teacherRole = await prisma.role.findFirstOrThrow({ where: { code: "TEACHER" } });
  for (const [a, n, withRole] of [
    [ceo, 1, false],
    [teacher, 2, true],
  ] as const) {
    const user = await prisma.user.create({
      data: {
        phone: phone(n),
        fullName: `${TAG} ${a.fullName}`,
        passwordHash: "x",
        organizationId: DEMO_ORG_ID,
      },
    });
    a.userId = user.id;
    if (withRole) {
      await prisma.userRole.create({ data: { userId: user.id, roleId: teacherRole.id } });
    }
  }
  branchId = (await createBranch(ceo, { name: `${TAG} A`, isActive: true })).id;
  ceo.branchIds = await demoBranchIds();
  ceo.activeBranchId = branchId;
  await prisma.userBranch.create({ data: { userId: teacher.userId, branchId } });
  teacher.branchIds = [branchId];
  const courseId = (
    await createCourse(ceo, {
      branchId,
      name: `${TAG} German`,
      description: undefined,
      price: 300_000,
      durationMonths: 24,
      gradingSystemId: null,
      color: null,
    })
  ).id;
  groupId = (
    await createGroup(ceo, {
      branchId,
      name: `${TAG} A1`,
      courseId,
      gradingSystemId: null,
      weekdayPattern: "ODD",
      slots: [1, 3, 5].map((weekday) => ({
        weekday,
        startTime: "18:00",
        endTime: "19:30",
        roomId: null,
      })),
      teachers: [{ userId: teacher.userId, role: "MAIN", shareType: "PERCENT", shareValue: 40 }],
      startDate: "2026-09-01",
      endDate: null,
      status: "ACTIVE",
    })
  ).id;
  const one = await addMember(ceo, groupId, {
    newStudent: { fullName: `${TAG} Student One`, phone: phone(11) },
    joinedAt: "2026-09-01",
    status: "ACTIVE",
    customPrice: null,
    note: null,
  });
  membershipOne = one.id;
  const two = await addMember(ceo, groupId, {
    newStudent: { fullName: `${TAG} Student Two` },
    joinedAt: "2026-09-01",
    status: "ACTIVE",
    customPrice: null,
    note: null,
  });
  membershipTwo = two.id;

  // Two past lessons: student one present with a grade, then absent; student two present twice.
  // The two latest days before today: the portal lists the last 40 lessons, and the group's
  // very first ones fell out of that list on 4 December 2026, three months after it began.
  const today = new Date(new Date().toISOString().slice(0, 10));
  const lessons = (
    await prisma.lesson.findMany({
      where: { groupId, date: { lt: today } },
      orderBy: { date: "desc" },
      take: 2,
    })
  ).reverse();
  expect(lessons).toHaveLength(2);
  const [first, second] = lessons as [(typeof lessons)[0], (typeof lessons)[0]];
  firstLessonId = first.id;
  secondLessonId = second.id;
  await prisma.attendance.createMany({
    data: [
      { lessonId: first.id, membershipId: membershipOne, status: "PRESENT" },
      { lessonId: second.id, membershipId: membershipOne, status: "ABSENT" },
      { lessonId: first.id, membershipId: membershipTwo, status: "PRESENT" },
      { lessonId: second.id, membershipId: membershipTwo, status: "PRESENT" },
    ],
  });
  await prisma.grade.createMany({
    data: [
      { lessonId: first.id, membershipId: membershipOne, score: 4, comment: "Gut" },
      { lessonId: first.id, membershipId: membershipTwo, score: 5 },
    ],
  });
  await prisma.payment.create({
    data: {
      studentId: one.studentId,
      membershipId: membershipOne,
      branchId,
      amount: 300_000,
      effectiveMonth: new Date("2026-09-01"),
      paidAt: new Date("2026-09-02"),
    },
  });
  tokenOne = (await listStudentLinks(teacher, groupId)).find(
    (l) => l.membershipId === membershipOne,
  )!.token;
});

afterAll(async () => {
  await prisma.payment.deleteMany({
    where: { membershipId: { in: [membershipOne, membershipTwo] } },
  });
  // Guarded: a setup that failed early must not turn these into table-wide deletes.
  if (groupId) await prisma.group.deleteMany({ where: { id: groupId } });
  await prisma.student.deleteMany({ where: { fullName: { startsWith: TAG } } });
  await prisma.course.deleteMany({ where: { name: { startsWith: TAG } } });
  await prisma.user.deleteMany({ where: { fullName: { startsWith: TAG } } });
  if (branchId) await prisma.branch.deleteMany({ where: { id: branchId } });
});

describe("student portal", () => {
  it("shows the student their own lessons, marks, money and group", async () => {
    const portal = await getPortal(tokenOne);
    expect(portal).not.toBeNull();
    expect(portal!.student.fullName).toBe(`${TAG} Student One`);
    expect(portal!.group).toMatchObject({ name: `${TAG} A1`, courseName: `${TAG} German` });
    expect(portal!.group.teachers).toEqual([`${TAG} Teacher`]);

    const marked = portal!.lessons.filter((l) => l.attendance);
    expect(marked.map((l) => l.attendance)).toEqual(["ABSENT", "PRESENT"]); // newest first
    const graded = portal!.lessons.find((l) => l.grade !== null)!;
    expect(graded).toMatchObject({ grade: 4, gradeComment: "Gut", attendance: "PRESENT" });
    expect(portal!.stats).toEqual({ lessonsHeld: 2, attendancePercent: 50, gradeAverage: 4 });

    expect(portal!.money.monthlyPrice).toBe(300_000);
    expect(portal!.money.payments).toHaveLength(1);
    expect(portal!.money.payments[0]).toMatchObject({ amount: 300_000, paidAt: "2026-09-02" });
    // Charged for September and October so far, paid once.
    expect(portal!.money.balance).toBeLessThan(0);

    expect(portal!.nextLesson).not.toBeNull();
    expect(portal!.nextLesson!.date >= new Date().toISOString().slice(0, 10)).toBe(true);
    expect(portal!.exams).toEqual([]);
    expect(portal!.tests).toEqual([]);
    expect(portal!.student.coins).toBe(0);
  });

  it("a lesson stops being the next one when it ends, not at midnight (A-273)", async () => {
    const [first, second] = await prisma.lesson.findMany({
      where: { groupId, date: { gt: new Date() } },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
      take: 2,
    });
    const day = first!.date.toISOString().slice(0, 10);
    const next = (at: string) =>
      prisma.lesson.findFirst({
        where: lessonsNotOver(groupId, new Date(`${day}T${at}:00+05:00`)),
        orderBy: [{ date: "asc" }, { startTime: "asc" }],
        select: { id: true },
      });
    // The lesson runs 18:00 to 19:30 on the centre's clock.
    expect((await next("08:00"))!.id).toBe(first!.id);
    expect((await next("19:29"))!.id).toBe(first!.id);
    expect((await next("19:30"))!.id).toBe(second!.id);
    expect((await next("23:59"))!.id).toBe(second!.id);
  });

  it("never mixes in another student's marks", async () => {
    const portal = await getPortal(tokenOne);
    // Student two has two PRESENT marks and a 5; none of that reaches student one's page.
    expect(portal!.lessons.filter((l) => l.grade === 5)).toHaveLength(0);
    expect(portal!.lessons.filter((l) => l.attendance === "PRESENT")).toHaveLength(1);
  });

  it("shows the teacher's note and takes the student's rating of a past lesson (A-168)", async () => {
    await updateLesson(teacher, firstLessonId, { studentNote: "Review unit 3" });
    let portal = (await getPortal(tokenOne))!;
    const first = portal.lessons.find((l) => l.id === firstLessonId)!;
    expect(first).toMatchObject({ studentNote: "Review unit 3", rating: null, canRate: true });
    // Absent that day: no rating; not held yet: no rating.
    expect(portal.lessons.find((l) => l.id === secondLessonId)!.canRate).toBe(false);
    await expect(
      ratePortalLesson(tokenOne, secondLessonId, { rating: 5, comment: null }),
    ).rejects.toMatchObject({ status: 409, message: "errors.ratingAbsent" });
    // A lesson on a later day is never over yet, whatever the time of day the test runs.
    const upcoming = await prisma.lesson.findFirstOrThrow({
      where: { groupId, date: { gt: new Date() } },
      orderBy: { date: "asc" },
      select: { id: true },
    });
    await expect(
      ratePortalLesson(tokenOne, upcoming.id, { rating: 5, comment: null }),
    ).rejects.toMatchObject({ status: 409, message: "errors.lessonNotOver" });

    expect(
      await ratePortalLesson(tokenOne, firstLessonId, { rating: 5, comment: "Great" }),
    ).toEqual({ lessonId: firstLessonId, rating: 5, comment: "Great" });
    // Changing one's mind keeps one row.
    await ratePortalLesson(tokenOne, firstLessonId, { rating: 4, comment: "Good" });
    portal = (await getPortal(tokenOne))!;
    expect(portal.lessons.find((l) => l.id === firstLessonId)!.rating).toEqual({
      rating: 4,
      comment: "Good",
    });
    const staff = await listLessonRatings(teacher, firstLessonId);
    expect(staff.average).toBe(4);
    expect(staff.rows).toHaveLength(1);
    expect(staff.rows[0]).toMatchObject({
      fullName: `${TAG} Student One`,
      rating: 4,
      comment: "Good",
    });
    const month = portal.lessons.find((l) => l.id === firstLessonId)!.date.slice(0, 7);
    const grid = await getMonthGrid(teacher, groupId, month);
    expect(grid.lessons.find((l) => l.id === firstLessonId)).toMatchObject({
      studentNote: "Review unit 3",
      rating: { average: 4, count: 1 },
    });
  });

  it("is gone with the link", async () => {
    expect(await getPortal("not-a-real-token-at-all-123")).toBeNull();
    await prisma.groupMembership.update({
      where: { id: membershipOne },
      data: { status: "ARCHIVED" },
    });
    expect(await getPortal(tokenOne)).toBeNull();
  });
});
