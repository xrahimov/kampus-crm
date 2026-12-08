/**
 * Fault reports from the phone app (A-282) against the real database: what is
 * kept and what is cut out, the narrow door, the owner's list with the same
 * fault as one line, the alert and the 90 days.
 */
import { NextRequest } from "next/server";
import { afterAll, describe, expect, it } from "vitest";

import { POST as reportRoute } from "@/app/api/v1/public/app-faults/route";
import { faultSignature, scrubFaultText } from "@/lib/app-faults";
import { prisma } from "@/server/db/prisma";
import type { Actor } from "@/server/rbac/authorize";
import {
  appFaultAlert,
  appFaultsSchema,
  FAULT_REQUESTS_MAX,
  FAULTS_KEEP_MS,
  listAppFaults,
  pruneAppFaults,
  recordAppFaults,
  type AppFaultsInput,
} from "@/server/services/system/app-faults.service";

import { DEMO_ORG_ID } from "./support/tenant";

const RUN = String(Date.now() % 100_000).padStart(5, "0");
const TAG = `fault-${RUN}`;
/** Each test lives in its own quiet hour, long ago, so it meets nobody else's reports. */
const LONG_AGO = new Date("2021-03-01T12:00:00Z");
const hoursAfter = (hours: number) => new Date(LONG_AGO.getTime() + hours * 3_600_000);

const owner: Actor = {
  userId: "",
  fullName: "Owner",
  organizationId: DEMO_ORG_ID,
  roles: ["CEO"],
  permissions: ["*"],
  branchIds: [],
  activeBranchId: null,
  isSiteOwner: true,
};
const ceo: Actor = { ...owner, fullName: "CEO", isSiteOwner: false };

const APP = { platform: "ios", version: "1.0.0", build: "8", osVersion: "19.1", device: "iPad" };
function input(faults: Array<Record<string, unknown>>, app: Record<string, unknown> = APP) {
  return appFaultsSchema.parse({ app, faults }) as AppFaultsInput;
}
const fault = (change: Record<string, unknown> = {}) => ({
  kind: "error",
  message: `${TAG} Cannot read property 'name' of undefined`,
  stack:
    "TypeError: x\n    at GroupScreen (index.ios.bundle:1:23456)\n    at render (index.ios.bundle:1:999)",
  screen: "/staff/group/[id]",
  at: new Date().toISOString(),
  ...change,
});

afterAll(async () => {
  await prisma.appFault.deleteMany({ where: { message: { contains: TAG } } });
  await prisma.loginAttempt.deleteMany({ where: { key: { startsWith: `fault:ip:${TAG}` } } });
});

describe("what a report may say", () => {
  it("cuts out a personal page's token, key-like values, a Bearer header and phone numbers", () => {
    const text = scrubFaultText(
      "GET /uz/class/Abcdefgh_ijklmnop-1234/homework and /class/trial/Zyxwvuts_rqponmlk-9876 " +
        'token="s3cr3t" code=482913 Bearer abc.def-ghi 0123456789abcdef0123456789abcdef01 +998 90 123 45 67',
    );
    expect(text).toContain("/class/…/homework");
    expect(text).toContain("/class/trial/…");
    for (const secret of [
      "Abcdefgh_ijklmnop-1234",
      "Zyxwvuts_rqponmlk-9876",
      "s3cr3t",
      "482913",
      "abc.def-ghi",
      "0123456789abcdef",
      "123 45 67",
    ]) {
      expect(text).not.toContain(secret);
    }
  });

  it("leaves ordinary words and code positions alone", () => {
    const text =
      "TypeError: undefined is not a function\n    at GroupScreen (index.ios.bundle:1:23456)";
    expect(scrubFaultText(text)).toBe(text);
  });

  it("calls two reports the same fault by kind, words without their numbers and the first place in code", () => {
    const one = {
      kind: "error",
      message: "Row 7 has no height",
      stack: "Error\n    at Row (a.js:1:10)",
    } as const;
    expect(
      faultSignature({
        ...one,
        message: "Row 12 has no height",
        stack: "Error\n    at Row (a.js:1:99)",
      }),
    ).toBe(faultSignature(one));
    expect(faultSignature({ ...one, kind: "render" })).not.toBe(faultSignature(one));
    expect(faultSignature({ ...one, stack: "Error\n    at Cell (a.js:1:10)" })).not.toBe(
      faultSignature(one),
    );
    expect(faultSignature({ ...one, message: "Row has no width" })).not.toBe(faultSignature(one));
  });
});

describe("keeping a report", () => {
  it("keeps what happened, where and on what, with who was signed in", async () => {
    const at = new Date(Date.now() - 60_000).toISOString();
    const { kept } = await recordAppFaults(
      input(
        [fault({ at, count: 3, message: `${TAG} kept /class/Abcdefgh_ijklmnop-1234 token=abc` })],
        {
          ...APP,
          update: "upd_42",
          locale: "uz-UZ",
        },
      ),
      { userId: "user_1", organizationId: DEMO_ORG_ID },
      `${TAG}-a`,
    );
    expect(kept).toBe(1);
    const row = await prisma.appFault.findFirstOrThrow({
      where: { message: { contains: `${TAG} kept` } },
    });
    expect(row).toMatchObject({
      kind: "error",
      message: `${TAG} kept /class/… token=…`,
      count: 3,
      screen: "/staff/group/[id]",
      platform: "ios",
      osVersion: "19.1",
      device: "iPad",
      appVersion: "1.0.0",
      appBuild: "8",
      appUpdate: "upd_42",
      locale: "uz-UZ",
      userId: "user_1",
      studentAccountId: null,
      organizationId: DEMO_ORG_ID,
    });
    expect(row.happenedAt.toISOString()).toBe(at);
    expect(row.signature).toBe(
      faultSignature({ kind: "error", message: row.message, stack: row.stack }),
    );
    expect(row.stack).toContain("at GroupScreen");
  });

  it("does not believe a phone's clock: never after the arrival, never older than reports are kept", async () => {
    const now = new Date();
    await recordAppFaults(
      input([
        fault({
          message: `${TAG} clock ahead`,
          at: new Date(now.getTime() + 86_400_000).toISOString(),
        }),
        fault({ message: `${TAG} clock behind`, at: "2019-01-01T00:00:00Z" }),
      ]),
      {},
      `${TAG}-b`,
      prisma,
      now,
    );
    const ahead = await prisma.appFault.findFirstOrThrow({
      where: { message: `${TAG} clock ahead` },
    });
    const behind = await prisma.appFault.findFirstOrThrow({
      where: { message: `${TAG} clock behind` },
    });
    expect(ahead.happenedAt.getTime()).toBe(now.getTime());
    expect(behind.happenedAt.getTime()).toBe(now.getTime() - FAULTS_KEEP_MS);
  });

  it("keeps a screen only as the router names it, never an address with a value in it", async () => {
    await recordAppFaults(
      input([fault({ message: `${TAG} odd screen`, screen: "/student/class/abc?paid=1 secret" })]),
      {},
      `${TAG}-c`,
    );
    const row = await prisma.appFault.findFirstOrThrow({ where: { message: `${TAG} odd screen` } });
    expect(row.screen).toBeNull();
  });

  it("shortens long texts and refuses what is not a report", () => {
    const long = input([fault({ message: "m".repeat(900), stack: "s".repeat(9000) })]);
    expect(long.faults[0]!.message).toHaveLength(500);
    expect(long.faults[0]!.stack).toHaveLength(6000);
    expect(appFaultsSchema.safeParse({ app: APP, faults: [] }).success).toBe(false);
    expect(
      appFaultsSchema.safeParse({ app: APP, faults: [fault({ kind: "gossip" })] }).success,
    ).toBe(false);
    expect(
      appFaultsSchema.safeParse({ app: APP, faults: [fault({ at: "yesterday" })] }).success,
    ).toBe(false);
    expect(
      appFaultsSchema.safeParse({ app: APP, faults: Array.from({ length: 21 }, () => fault()) })
        .success,
    ).toBe(false);
    expect(
      appFaultsSchema.safeParse({ app: { ...APP, platform: "windows" }, faults: [fault()] })
        .success,
    ).toBe(false);
  });

  it("lets one address send only so many requests in ten minutes", async () => {
    const ip = `${TAG}-flood`;
    for (let i = 0; i < FAULT_REQUESTS_MAX; i += 1) {
      await recordAppFaults(input([fault({ message: `${TAG} flood` })]), {}, ip);
    }
    await expect(
      recordAppFaults(input([fault({ message: `${TAG} flood` })]), {}, ip),
    ).rejects.toMatchObject({
      code: "RATE_LIMITED",
    });
    expect(await prisma.appFault.count({ where: { message: `${TAG} flood` } })).toBe(
      FAULT_REQUESTS_MAX,
    );
  });

  it("is open to anyone at its address, and says how many it kept", async () => {
    const request = new NextRequest("http://localhost:3000/api/v1/public/app-faults", {
      method: "POST",
      headers: {
        host: "localhost:3000",
        "content-type": "application/json",
        "x-forwarded-for": `${TAG}-r`,
      },
      body: JSON.stringify({ app: APP, faults: [fault({ message: `${TAG} by route` })] }),
    });
    const response = await reportRoute(request, { params: Promise.resolve({}) } as never);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ kept: 1 });
    const row = await prisma.appFault.findFirstOrThrow({ where: { message: `${TAG} by route` } });
    expect(row).toMatchObject({ userId: null, studentAccountId: null, organizationId: null });

    const bad = new NextRequest("http://localhost:3000/api/v1/public/app-faults", {
      method: "POST",
      headers: {
        host: "localhost:3000",
        "content-type": "application/json",
        "x-forwarded-for": `${TAG}-r`,
      },
      body: JSON.stringify({ app: APP, faults: [{ kind: "error" }] }),
    });
    const refused = await reportRoute(bad, { params: Promise.resolve({}) } as never);
    expect(refused.status).toBeGreaterThanOrEqual(400);
    expect(refused.status).toBeLessThan(500);
  });
});

describe("the owner's list", () => {
  const row = (change: Record<string, unknown>) => ({
    happenedAt: LONG_AGO,
    createdAt: LONG_AGO,
    kind: "render",
    message: `${TAG} list gradebook`,
    stack: "Error\n    at Gradebook (b.js:1:1)",
    signature: `${TAG}-s1`,
    count: 1,
    screen: "/staff/gradebook/[id]",
    platform: "android",
    osVersion: "16",
    device: "SM-F966B",
    appVersion: "1.0.0",
    appBuild: "32",
    ...change,
  });

  it("is the site owner's alone", async () => {
    await expect(listAppFaults(ceo)).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("shows the same fault as one line with how often, to how many, on what, newest first", async () => {
    const teacher = await prisma.user.findFirstOrThrow({
      where: { organizationId: DEMO_ORG_ID },
      select: { id: true, fullName: true },
    });
    await prisma.appFault.createMany({
      data: [
        row({ happenedAt: hoursAfter(1), count: 2, userId: "someone-else" }),
        row({
          happenedAt: hoursAfter(3),
          userId: teacher.id,
          organizationId: DEMO_ORG_ID,
          appBuild: "33",
          platform: "ios",
          osVersion: "19.1",
          device: "iPad (10th generation)",
          stack: "Error\n    at Gradebook (b.js:1:7)",
        }),
        row({ happenedAt: hoursAfter(2), userId: teacher.id, screen: "/staff/group/[id]" }),
        row({
          happenedAt: hoursAfter(4),
          kind: "promise",
          message: `${TAG} list quiet`,
          signature: `${TAG}-s2`,
          stack: null,
          screen: null,
        }),
      ],
    });
    // The period ends five hours after the first report and reaches back a day.
    const list = await listAppFaults(owner, { days: 1 }, prisma, hoursAfter(5));
    const mine = list.groups.filter((group) => group.signature.startsWith(TAG));
    expect(mine.map((group) => group.signature)).toEqual([`${TAG}-s2`, `${TAG}-s1`]);
    expect(mine[1]).toMatchObject({
      kind: "render",
      message: `${TAG} list gradebook`,
      times: 4,
      reports: 3,
      people: 2,
      firstAt: hoursAfter(1).toISOString(),
      lastAt: hoursAfter(3).toISOString(),
      versions: ["1.0.0 (33)", "1.0.0 (32)"],
      devices: ["iOS 19.1, iPad (10th generation)", "Android 16, SM-F966B"],
      screens: ["/staff/gradebook/[id]", "/staff/group/[id]"],
      stack: "Error\n    at Gradebook (b.js:1:7)",
    });
    expect(mine[1]!.lastWho).toContain(teacher.fullName);
    expect(mine[0]).toMatchObject({
      kind: "promise",
      times: 1,
      people: 0,
      stack: null,
      lastWho: null,
    });
    expect(list.days).toBe(1);
    expect(list.reports).toBeGreaterThanOrEqual(4);
    expect(list.serious).toBeGreaterThanOrEqual(3);
  });

  it("looks no further back than asked, and never further than 90 days", async () => {
    const early = await listAppFaults(owner, { days: 1 }, prisma, hoursAfter(30));
    expect(early.groups.some((group) => group.signature === `${TAG}-s1`)).toBe(false);
    expect((await listAppFaults(owner, { days: 4000 })).days).toBe(90);
    expect((await listAppFaults(owner, { days: 0 })).days).toBe(1);
  });
});

describe("the alert and the 90 days", () => {
  const WHEN = new Date("2021-06-01T12:00:00Z");
  const serious = (minutesBefore: number, kind = "fatal") => ({
    happenedAt: new Date(WHEN.getTime() - minutesBefore * 60_000),
    createdAt: new Date(WHEN.getTime() - minutesBefore * 60_000),
    kind,
    message: `${TAG} alert the lesson closed`,
    signature: `${TAG}-s3`,
    platform: "ios",
    appVersion: "1.0.0",
    appBuild: "8",
  });

  it("stays quiet for a fault or two, and for faults nobody noticed", async () => {
    await prisma.appFault.createMany({
      data: [serious(10), serious(20), serious(30, "error"), serious(40, "promise"), serious(90)],
    });
    expect(await appFaultAlert(prisma, WHEN)).toBeNull();
  });

  it("speaks when several people's app failed within the hour", async () => {
    await prisma.appFault.create({ data: serious(5, "closed") });
    const message = await appFaultAlert(prisma, WHEN);
    expect(message).toContain("3 faults in the last hour");
    expect(message).toContain("iOS 1.0.0 (8)");
    expect(message).toContain(`${TAG} alert the lesson closed`);
    // An hour later it is over.
    expect(await appFaultAlert(prisma, new Date(WHEN.getTime() + 3_600_000))).toBeNull();
  });

  it("drops reports older than 90 days and keeps the rest", async () => {
    const now = new Date(WHEN.getTime() + FAULTS_KEEP_MS - 25 * 60_000);
    const before = await prisma.appFault.count({ where: { signature: `${TAG}-s3` } });
    expect(before).toBe(6);
    await pruneAppFaults(prisma, now);
    // What arrived in the 25 minutes before WHEN is younger than 90 days at `now`.
    const left = await prisma.appFault.findMany({ where: { signature: `${TAG}-s3` } });
    expect(left.map((one) => one.kind).sort()).toEqual(["closed", "fatal", "fatal"]);
  });
});
