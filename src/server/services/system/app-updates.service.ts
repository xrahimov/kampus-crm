import {
  hasCode,
  isUpdateId,
  UPDATE_PLATFORMS,
  type StoredUpdate,
  type UpdatePlatform,
} from "@/lib/app-updates";
import { newestUpdateFor, storedAppUpdates, updateManifest } from "@/server/app-updates";
import { prisma, type DbClient } from "@/server/db/prisma";
import { authorizeSiteOwner, type Actor } from "@/server/rbac/authorize";

/*
 * Updates that reach installed apps without a store build (A-283). Every
 * time the app starts it asks this server whether there is newer code for
 * the build it is; the answer follows the Expo Updates protocol
 * (docs.expo.dev/technical-specs/expo-updates-1), served from Kampus's own
 * server and from nobody else's.
 *
 * What an update may change is the app's JavaScript and pictures. Anything
 * native (a new library, a permission, the app's settings) changes the
 * build's runtime version, and a phone with another runtime version is told
 * there is nothing new: it waits for the store.
 */

export const CHECKS_KEEP_DAYS = 30;
/** How many different lines (platform, build, update) one day may hold. */
export const CHECK_KINDS_A_DAY = 500;

export interface UpdateCheck {
  platform: string | null;
  runtimeVersion: string | null;
  /** 0 for the oldest apps, 1 otherwise. */
  protocolVersion: number;
  /** The update the phone is running, and the one its store build came with. */
  currentUpdateId: string | null;
  embeddedUpdateId: string | null;
  /** The address the phone reached the server at: the files are offered from the same one. */
  origin: string;
}

export type UpdateAnswer =
  | { kind: "refused"; status: 400 | 404; reason: string }
  | { kind: "nothing" }
  | { kind: "update"; manifest: NonNullable<ReturnType<typeof updateManifest>> }
  | { kind: "rollBack"; commitTime: string };

function isPlatform(value: string | null): value is UpdatePlatform {
  return (UPDATE_PLATFORMS as readonly string[]).includes(value ?? "");
}

/** What to tell a phone that asked. Pure: the folder's updates go in. */
export function decideUpdate(check: UpdateCheck, updates: StoredUpdate[]): UpdateAnswer {
  if (!isPlatform(check.platform)) {
    return { kind: "refused", status: 400, reason: "Unsupported platform." };
  }
  if (!check.runtimeVersion) {
    return { kind: "refused", status: 400, reason: "No runtime version." };
  }
  const newest = newestUpdateFor(updates, check.platform, check.runtimeVersion);
  // The oldest protocol has no word for "nothing new": it gets "not found".
  const nothing: UpdateAnswer =
    check.protocolVersion >= 1
      ? { kind: "nothing" }
      : { kind: "refused", status: 404, reason: "No update available." };
  if (!newest) return nothing;

  if (newest.rollBack) {
    // Already on the code the build came with: nothing to go back to.
    const onOwnCode =
      !check.currentUpdateId ||
      (check.embeddedUpdateId !== null && check.embeddedUpdateId === check.currentUpdateId);
    if (check.protocolVersion < 1 || onOwnCode) return nothing;
    return { kind: "rollBack", commitTime: newest.createdAt };
  }
  if (check.currentUpdateId === newest.id) return nothing;
  const manifest = updateManifest(newest, check.platform, check.origin);
  return manifest ? { kind: "update", manifest } : nothing;
}

const BOUNDARY = "kampus-update-boundary";

function part(name: string, body: unknown): string {
  return (
    `--${BOUNDARY}\r\n` +
    `content-disposition: form-data; name="${name}"\r\n` +
    `content-type: application/json; charset=utf-8\r\n\r\n` +
    `${JSON.stringify(body)}\r\n`
  );
}

/** The answer on the wire, as the protocol asks for it. */
export function updateResponse(answer: UpdateAnswer, protocolVersion: number): Response {
  if (answer.kind === "refused") {
    return Response.json({ error: answer.reason }, { status: answer.status });
  }
  const parts =
    answer.kind === "update"
      ? part("manifest", answer.manifest) + part("extensions", { assetRequestHeaders: {} })
      : answer.kind === "rollBack"
        ? part("directive", {
            type: "rollBackToEmbedded",
            parameters: { commitTime: answer.commitTime },
          })
        : part("directive", { type: "noUpdateAvailable" });
  return new Response(`${parts}--${BOUNDARY}--\r\n`, {
    status: 200,
    headers: {
      "content-type": `multipart/mixed; boundary=${BOUNDARY}`,
      "expo-protocol-version": String(protocolVersion >= 1 ? 1 : 0),
      "expo-sfv-version": "0",
      "expo-manifest-filters": "",
      "expo-server-defined-headers": "",
      "cache-control": "private, max-age=0",
    },
  });
}

/**
 * Counts that an app asked, by day, platform, build and the update it runs.
 * Never throws: a count that cannot be written is lost, the phone's answer
 * is not. No person and no device is noted, only the count.
 */
export async function countUpdateCheck(
  check: UpdateCheck,
  db: DbClient = prisma,
  now = new Date(),
): Promise<void> {
  if (!isPlatform(check.platform) || !check.runtimeVersion) return;
  // A build's name is letters, digits and a few marks; anything else is not a build of ours.
  if (!/^[A-Za-z0-9._-]{1,64}$/.test(check.runtimeVersion)) return;
  const onOwnCode =
    !check.currentUpdateId ||
    (check.embeddedUpdateId !== null && check.embeddedUpdateId === check.currentUpdateId);
  const updateId = onOwnCode ? "" : (check.currentUpdateId ?? "");
  const key = {
    day: now.toISOString().slice(0, 10),
    platform: check.platform,
    runtimeVersion: check.runtimeVersion,
    // An id that is not an update's id is somebody's own text: counted as "another update".
    updateId: updateId === "" || isUpdateId(updateId) ? updateId : "other",
  };
  const add = () => db.appUpdateCheck.updateMany({ where: key, data: { count: { increment: 1 } } });
  try {
    if ((await add()).count > 0) return;
    // The day's first start of this kind. Anybody can send any build's name here, so a day
    // holds a bounded number of lines; past that, new kinds are not counted.
    if ((await db.appUpdateCheck.count({ where: { day: key.day } })) >= CHECK_KINDS_A_DAY) return;
    await db.appUpdateCheck.create({ data: { ...key, count: 1 } });
  } catch {
    // Two phones made the line at once: the second finds it.
    await add().catch(() => undefined);
  }
}

/** A phone asked: decide, count, answer. */
export async function answerUpdateCheck(
  check: UpdateCheck,
  db: DbClient = prisma,
): Promise<Response> {
  const answer = decideUpdate(check, await storedAppUpdates());
  // The phone's answer does not wait for the count.
  void countUpdateCheck(check, db);
  return updateResponse(answer, check.protocolVersion);
}

export interface AppUpdateDto {
  id: string;
  createdAt: string;
  message: string;
  commit: string | null;
  rollBack: boolean;
  /** The builds it was made for. */
  platforms: Array<{ platform: UpdatePlatform; runtimeVersion: string }>;
  /** Starts of the app on this update in the last seven days. */
  starts: number;
}

export interface AppBuildDto {
  platform: UpdatePlatform;
  runtimeVersion: string;
  /** Starts in the last seven days, and how many of them ran the newest update made for this build. */
  starts: number;
  onNewest: number;
  /** The newest update made for this build, when there is one. */
  newestId: string | null;
}

export interface AppUpdatesDto {
  days: number;
  updates: AppUpdateDto[];
  /** What installed apps are, as far as they asked. */
  builds: AppBuildDto[];
}

/** The updates on the server and what installed apps run. Site owner only. */
export async function getAppUpdates(
  actor: Actor,
  db: DbClient = prisma,
  now = new Date(),
): Promise<AppUpdatesDto> {
  authorizeSiteOwner(actor);
  const days = 7;
  const since = new Date(now.getTime() - (days - 1) * 24 * 3_600_000).toISOString().slice(0, 10);
  const [stored, checks] = await Promise.all([
    storedAppUpdates(),
    db.appUpdateCheck.findMany({
      where: { day: { gte: since, lte: now.toISOString().slice(0, 10) } },
    }),
  ]);

  const startsOn = new Map<string, number>();
  const builds = new Map<string, AppBuildDto>();
  for (const row of checks) {
    if (row.updateId) startsOn.set(row.updateId, (startsOn.get(row.updateId) ?? 0) + row.count);
    if (!isPlatform(row.platform)) continue;
    const key = `${row.platform}|${row.runtimeVersion}`;
    const newest = newestUpdateFor(stored, row.platform, row.runtimeVersion);
    const build = builds.get(key) ?? {
      platform: row.platform,
      runtimeVersion: row.runtimeVersion,
      starts: 0,
      onNewest: 0,
      newestId: newest?.id ?? null,
    };
    build.starts += row.count;
    // After a roll-back the newest is the build's own code.
    const onNewest = newest
      ? newest.rollBack
        ? row.updateId === ""
        : row.updateId === newest.id
      : false;
    if (onNewest) build.onNewest += row.count;
    builds.set(key, build);
  }

  return {
    days,
    updates: stored.map((update) => ({
      id: update.id,
      createdAt: update.createdAt,
      message: update.message,
      commit: update.commit,
      rollBack: update.rollBack === true,
      platforms: UPDATE_PLATFORMS.flatMap((platform) => {
        const files = update.platforms[platform];
        return files && (update.rollBack || hasCode(files))
          ? [{ platform, runtimeVersion: files.runtimeVersion }]
          : [];
      }),
      starts: startsOn.get(update.id) ?? 0,
    })),
    builds: [...builds.values()].sort((a, b) => b.starts - a.starts),
  };
}

/** Counts older than a month go; the monitoring pass calls this. */
export async function pruneUpdateChecks(db: DbClient = prisma, now = new Date()): Promise<number> {
  const before = new Date(now.getTime() - CHECKS_KEEP_DAYS * 24 * 3_600_000)
    .toISOString()
    .slice(0, 10);
  const { count } = await db.appUpdateCheck.deleteMany({ where: { day: { lt: before } } });
  return count;
}
