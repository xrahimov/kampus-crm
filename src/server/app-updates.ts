import { createReadStream } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";

import { z } from "zod";

import {
  hasCode,
  isUpdateId,
  isUpdatePath,
  type StoredUpdate,
  type UpdateFile,
  type UpdatePlatform,
} from "@/lib/app-updates";

import type { StoredRange } from "./storage/storage";

/**
 * Updates for installed apps (A-283). They are files built outside the
 * repository and copied into one folder beside the app, like the how-to
 * videos: `<folder>/<update id>/update.json` and the files it names. An update
 * that is not in the folder does not exist, so a server without the folder
 * tells every phone there is nothing new.
 */
export function appUpdatesDir(): string {
  // Configuration, not part of the project: the hint keeps the bundler from packing the
  // repository into the server output because of it.
  return path.resolve(/*turbopackIgnore: true*/ process.env.APP_UPDATES_DIR || "app-updates");
}

const file = z.object({
  path: z.string().refine(isUpdatePath),
  hash: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  key: z.string().regex(/^[0-9a-f]{32}$/),
  contentType: z.string().min(3).max(100),
  fileExtension: z
    .string()
    .regex(/^\.[A-Za-z0-9]{1,10}$/)
    .optional(),
});
const platform = z.union([
  z.object({
    runtimeVersion: z.string().min(1).max(100),
    launchAsset: file,
    assets: z.array(file).max(2000),
  }),
  // A roll-back names the build and nothing else. Strict, so that an entry whose
  // file list is wrong is refused whole instead of being read as one without code.
  z.object({ runtimeVersion: z.string().min(1).max(100) }).strict(),
]);
const stored = z.object({
  id: z.string().refine(isUpdateId),
  createdAt: z.string().datetime({ offset: true }),
  message: z.string().max(500).default(""),
  commit: z.string().max(64).nullish(),
  rollBack: z.boolean().optional(),
  platforms: z.object({ ios: platform.optional(), android: platform.optional() }),
  expoConfig: z.unknown().optional(),
});

/** Whether every file an update lists lies in its folder. */
async function isWhole(dir: string, update: StoredUpdate): Promise<boolean> {
  const paths = new Set(
    (["ios", "android"] as const)
      .map((name) => update.platforms[name])
      .filter(hasCode)
      .flatMap((files) => [files.launchAsset, ...files.assets])
      .map((one) => one.path),
  );
  const found = await Promise.all(
    [...paths].map((one) =>
      stat(path.join(/*turbopackIgnore: true*/ dir, update.id, one)).then(
        (info) => info.isFile(),
        () => false,
      ),
    ),
  );
  return found.every(Boolean);
}

/** How long a look into the folder is trusted: a new update is offered within half a minute. */
const FRESH_MS = 30_000;
let seen: { dir: string; at: number; updates: StoredUpdate[] } | null = null;

/** Every readable update in the folder, newest first. Reads the folder at most twice a minute. */
export async function storedAppUpdates(): Promise<StoredUpdate[]> {
  const dir = appUpdatesDir();
  if (seen && seen.dir === dir && Date.now() - seen.at < FRESH_MS) return seen.updates;
  let names: string[];
  try {
    names = await readdir(/*turbopackIgnore: true*/ dir);
  } catch {
    names = [];
  }
  const updates: StoredUpdate[] = [];
  for (const name of names.filter(isUpdateId)) {
    try {
      const raw = await readFile(
        path.join(/*turbopackIgnore: true*/ dir, name, "update.json"),
        "utf8",
      );
      const parsed = stored.safeParse(JSON.parse(raw));
      // A folder whose file names another update, or cannot be read, is passed over.
      if (!parsed.success || parsed.data.id !== name) continue;
      const update = { ...parsed.data, commit: parsed.data.commit ?? null } as StoredUpdate;
      // So is one that is still being copied: every file it lists must be there.
      if (!(await isWhole(dir, update))) continue;
      updates.push(update);
    } catch {
      // Half-copied or not an update: not offered.
    }
  }
  updates.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  seen = { dir, at: Date.now(), updates };
  return updates;
}

/** Forgets what was seen in the folder (tests put updates there and look again). */
export function forgetAppUpdates(): void {
  seen = null;
}

/** The newest update made for this platform's build, or null. */
export function newestUpdateFor(
  updates: StoredUpdate[],
  platformName: UpdatePlatform,
  runtimeVersion: string,
): StoredUpdate | null {
  return (
    updates.find((update) => update.platforms[platformName]?.runtimeVersion === runtimeVersion) ??
    null
  );
}

/** What the phone is sent about an update: the Expo Updates manifest. */
export function updateManifest(update: StoredUpdate, platformName: UpdatePlatform, origin: string) {
  const files = update.platforms[platformName];
  if (!hasCode(files)) return null;
  const address = (one: UpdateFile) =>
    `${origin}/api/v1/app-updates/assets/${update.id}/${one.path}`;
  return {
    id: update.id,
    createdAt: update.createdAt,
    runtimeVersion: files.runtimeVersion,
    launchAsset: {
      hash: files.launchAsset.hash,
      key: files.launchAsset.key,
      contentType: "application/javascript",
      url: address(files.launchAsset),
    },
    assets: files.assets.map((one) => ({
      hash: one.hash,
      key: one.key,
      contentType: one.contentType,
      ...(one.fileExtension ? { fileExtension: one.fileExtension } : {}),
      url: address(one),
    })),
    metadata: {},
    extra: update.expoConfig ? { expoClient: update.expoConfig } : {},
  };
}

/**
 * The bytes of one file of an update. Only a file the update's own list names
 * is served: the path that was asked for is looked up, never opened as typed.
 */
export async function appUpdateFile(id: string, asked: string): Promise<StoredRange | null> {
  if (!isUpdateId(id) || !isUpdatePath(asked)) return null;
  const update = (await storedAppUpdates()).find((one) => one.id === id);
  if (!update) return null;
  const listed = (["ios", "android"] as const)
    .map((name) => update.platforms[name])
    .filter(hasCode)
    .flatMap((files) => [files.launchAsset, ...files.assets])
    .find((one) => one.path === asked);
  if (!listed) return null;
  const location = path.join(/*turbopackIgnore: true*/ appUpdatesDir(), id, listed.path);
  let size: number;
  try {
    const info = await stat(/*turbopackIgnore: true*/ location);
    if (!info.isFile()) return null;
    size = info.size;
  } catch {
    return null;
  }
  const stream =
    size === 0
      ? new ReadableStream<Uint8Array>({ start: (c) => c.close() })
      : (Readable.toWeb(
          createReadStream(/*turbopackIgnore: true*/ location),
        ) as ReadableStream<Uint8Array>);
  return { stream, start: 0, end: Math.max(0, size - 1), size, contentType: listed.contentType };
}
