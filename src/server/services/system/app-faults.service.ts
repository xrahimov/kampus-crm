import { z } from "zod";

import {
  FAULT_BATCH_MAX,
  FAULT_KINDS,
  FAULT_MESSAGE_MAX,
  FAULT_STACK_MAX,
  SERIOUS_FAULTS,
  faultSignature,
  scrubFaultText,
  type FaultKind,
} from "@/lib/app-faults";
import { prisma, type DbClient } from "@/server/db/prisma";
import { AppError } from "@/server/errors/app-error";
import { authorizeSiteOwner, type Actor } from "@/server/rbac/authorize";

/*
 * Fault reports from the phone app (A-282). The app tells the server when its
 * own code failed: an error nobody caught, a screen that did not draw, a run
 * that ended without being closed. The reports are kept here, on Kampus's own
 * server, for 90 days, and read by the site owner on Settings → Organisations.
 * Nothing is sent to an outside service.
 *
 * Anyone can send a report (a fault may happen before the sign-in), so the
 * door is narrow: a few requests per address, a daily ceiling for the whole
 * table, short texts, and anything that reads like a key cut out.
 */

export const FAULT_REQUESTS_MAX = 30;
export const FAULT_REQUESTS_WINDOW_MS = 10 * 60_000;
/** More than this in a day is a broken build, not news: the rest is dropped. */
export const FAULTS_PER_DAY_MAX = 5000;
export const FAULTS_KEEP_MS = 90 * 24 * 3_600_000;
/** This many serious faults within the hour is worth a message to the owner. */
export const FAULT_ALERT_COUNT = 3;
export const FAULT_ALERT_MS = 3_600_000;

const short = (max: number) =>
  z
    .string()
    .trim()
    .max(max * 4)
    .transform((text) => text.slice(0, max));
const optional = (max: number) =>
  short(max)
    .nullish()
    .transform((text) => text || null);

export const appFaultsSchema = z.object({
  app: z.object({
    platform: z.enum(["ios", "android", "web"]),
    version: short(40).pipe(z.string().min(1)),
    build: optional(40),
    update: optional(80),
    osVersion: optional(40),
    device: optional(80),
    locale: optional(20),
  }),
  faults: z
    .array(
      z.object({
        kind: z.enum(FAULT_KINDS),
        message: short(FAULT_MESSAGE_MAX),
        stack: optional(FAULT_STACK_MAX),
        screen: optional(200),
        at: z.string().datetime({ offset: true }),
        count: z.number().int().min(1).max(10_000).optional(),
      }),
    )
    .min(1)
    .max(FAULT_BATCH_MAX),
});
export type AppFaultsInput = z.infer<typeof appFaultsSchema>;

/** Who was signed in on the phone, when someone was. */
export interface FaultSender {
  userId?: string | null;
  studentAccountId?: string | null;
  organizationId?: string | null;
}

/**
 * Keeps what the app reported. Answers with how many were kept; a flood is
 * dropped without an error, because the app can do nothing about it.
 */
export async function recordAppFaults(
  input: AppFaultsInput,
  sender: FaultSender,
  ip: string | null,
  db: DbClient = prisma,
  now = new Date(),
): Promise<{ kept: number }> {
  const key = `fault:ip:${ip ?? "unknown"}`;
  const recent = await db.loginAttempt.count({
    where: { key, createdAt: { gt: new Date(now.getTime() - FAULT_REQUESTS_WINDOW_MS) } },
  });
  if (recent >= FAULT_REQUESTS_MAX) {
    throw AppError.rateLimited(Math.ceil(FAULT_REQUESTS_WINDOW_MS / 1000));
  }
  await db.loginAttempt.create({ data: { key } });

  const today = await db.appFault.count({
    where: { createdAt: { gt: new Date(now.getTime() - 24 * 3_600_000) } },
  });
  const room = Math.max(0, FAULTS_PER_DAY_MAX - today);
  const rows = input.faults.slice(0, room).map((fault) => {
    const message = scrubFaultText(fault.message) || "(no message)";
    const stack = fault.stack ? scrubFaultText(fault.stack) : null;
    // A phone's clock may be wrong: a report is never dated after its arrival,
    // nor before the time reports are kept for.
    const said = new Date(fault.at).getTime();
    const happenedAt = new Date(
      Math.min(now.getTime(), Math.max(said, now.getTime() - FAULTS_KEEP_MS)),
    );
    return {
      happenedAt,
      kind: fault.kind,
      message,
      stack,
      signature: faultSignature({ kind: fault.kind, message, stack }),
      count: fault.count ?? 1,
      // Only the router's own name of a screen: a value in square brackets, never a real one.
      screen: fault.screen && /^[\w/()[\].+-]+$/.test(fault.screen) ? fault.screen : null,
      platform: input.app.platform,
      osVersion: input.app.osVersion,
      device: input.app.device,
      appVersion: input.app.version,
      appBuild: input.app.build,
      appUpdate: input.app.update,
      locale: input.app.locale,
      userId: sender.userId ?? null,
      studentAccountId: sender.studentAccountId ?? null,
      organizationId: sender.organizationId ?? null,
    };
  });
  if (rows.length > 0) await db.appFault.createMany({ data: rows });
  return { kept: rows.length };
}

export interface AppFaultGroupDto {
  signature: string;
  kind: FaultKind;
  message: string;
  /** How many times it was seen, and on how many reports. */
  times: number;
  reports: number;
  /** Different people it happened to, as far as they were signed in. */
  people: number;
  firstAt: string;
  lastAt: string;
  /** "1.0.0 (8)", newest report first. */
  versions: string[];
  /** "iOS 19.1, iPad13,18", newest report first. */
  devices: string[];
  screens: string[];
  /** The newest report's stack and who sent it. */
  stack: string | null;
  lastWho: string | null;
}

export interface AppFaultsDto {
  days: number;
  /** Reports in the period, and how many of them a person noticed. */
  reports: number;
  serious: number;
  last24h: number;
  groups: AppFaultGroupDto[];
}

const PLATFORM_NAME: Record<string, string> = { ios: "iOS", android: "Android", web: "Web" };

function unique(values: Array<string | null>, max = 4): string[] {
  return [...new Set(values.filter((value): value is string => Boolean(value)))].slice(0, max);
}

/** The faults of the last days, the same fault as one line, newest first. Site owner only. */
export async function listAppFaults(
  actor: Actor,
  options: { days?: number } = {},
  db: DbClient = prisma,
  now = new Date(),
): Promise<AppFaultsDto> {
  authorizeSiteOwner(actor);
  const days = Math.min(90, Math.max(1, Math.round(options.days ?? 30)));
  const since = new Date(now.getTime() - days * 24 * 3_600_000);
  const rows = await db.appFault.findMany({
    where: { happenedAt: { gte: since } },
    orderBy: { happenedAt: "desc" },
    take: 2000,
  });

  const bySignature = new Map<string, typeof rows>();
  for (const row of rows) {
    const list = bySignature.get(row.signature);
    if (list) list.push(row);
    else bySignature.set(row.signature, [row]);
  }

  // The newest report of each fault names who met it last.
  const newest = [...bySignature.values()].map((list) => list[0]!);
  const userIds = unique(
    newest.map((row) => row.userId),
    500,
  );
  const accountIds = unique(
    newest.map((row) => row.studentAccountId),
    500,
  );
  const organizationIds = unique(
    newest.map((row) => row.organizationId),
    500,
  );
  const [users, accounts, organizations] = await Promise.all([
    userIds.length
      ? db.user.findMany({ where: { id: { in: userIds } }, select: { id: true, fullName: true } })
      : [],
    accountIds.length
      ? db.studentAccount.findMany({
          where: { id: { in: accountIds } },
          select: { id: true, name: true },
        })
      : [],
    organizationIds.length
      ? db.organization.findMany({
          where: { id: { in: organizationIds } },
          select: { id: true, name: true },
        })
      : [],
  ]);
  const userName = new Map(users.map((user) => [user.id, user.fullName]));
  const accountName = new Map(accounts.map((account) => [account.id, account.name]));
  const organizationName = new Map(organizations.map((one) => [one.id, one.name]));

  const groups: AppFaultGroupDto[] = [...bySignature.values()].map((list) => {
    const last = list[0]!;
    const person = last.userId
      ? userName.get(last.userId)
      : last.studentAccountId
        ? accountName.get(last.studentAccountId)
        : null;
    const centre = last.organizationId ? organizationName.get(last.organizationId) : null;
    return {
      signature: last.signature,
      kind: last.kind as FaultKind,
      message: last.message,
      times: list.reduce((sum, row) => sum + row.count, 0),
      reports: list.length,
      people: new Set(
        list.map((row) => row.userId ?? row.studentAccountId).filter((id) => Boolean(id)),
      ).size,
      firstAt: list[list.length - 1]!.happenedAt.toISOString(),
      lastAt: last.happenedAt.toISOString(),
      versions: unique(
        list.map((row) =>
          [row.appVersion, row.appBuild ? `(${row.appBuild})` : null, row.appUpdate]
            .filter(Boolean)
            .join(" "),
        ),
      ),
      devices: unique(
        list.map((row) =>
          [
            [PLATFORM_NAME[row.platform] ?? row.platform, row.osVersion].filter(Boolean).join(" "),
            row.device,
          ]
            .filter(Boolean)
            .join(", "),
        ),
      ),
      screens: unique(list.map((row) => row.screen)),
      stack: last.stack,
      lastWho: [person, centre].filter(Boolean).join(", ") || null,
    };
  });

  const dayAgo = now.getTime() - 24 * 3_600_000;
  return {
    days,
    reports: rows.length,
    serious: rows.filter((row) => SERIOUS_FAULTS.includes(row.kind as FaultKind)).length,
    last24h: rows.filter((row) => row.happenedAt.getTime() >= dayAgo).length,
    groups,
  };
}

/**
 * The owner's alert, when the app is failing for people right now: several
 * serious faults arrived within the hour. Null when all is quiet.
 */
export async function appFaultAlert(
  db: DbClient = prisma,
  now = new Date(),
): Promise<string | null> {
  const recent = await db.appFault.findMany({
    where: {
      createdAt: { gte: new Date(now.getTime() - FAULT_ALERT_MS) },
      kind: { in: [...SERIOUS_FAULTS] },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { message: true, platform: true, appVersion: true, appBuild: true },
  });
  if (recent.length < FAULT_ALERT_COUNT) return null;
  const last = recent[0]!;
  const where = `${PLATFORM_NAME[last.platform] ?? last.platform} ${last.appVersion}${
    last.appBuild ? ` (${last.appBuild})` : ""
  }`;
  return `The phone app reported ${recent.length} faults in the last hour. Last, on ${where}: ${last.message.slice(0, 200)}`;
}

/** Reports older than 90 days go; the monitoring pass calls this. */
export async function pruneAppFaults(db: DbClient = prisma, now = new Date()): Promise<number> {
  const { count } = await db.appFault.deleteMany({
    where: { createdAt: { lt: new Date(now.getTime() - FAULTS_KEEP_MS) } },
  });
  return count;
}
