// @ts-check
/*
 * Packs an update for installed apps (A-283): turns what `expo export` wrote
 * into the folder the Kampus server serves. Kept apart from the command that
 * runs Expo (`make-update.mjs`) so that it can be tested without it.
 *
 * The shape written here is `StoredUpdate` in `src/lib/app-updates.ts`.
 */
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  ttf: "font/ttf",
  otf: "font/otf",
  woff: "font/woff",
  woff2: "font/woff2",
  json: "application/json",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  wav: "audio/wav",
  mp4: "video/mp4",
  html: "text/html",
  txt: "text/plain",
};

/** What the phone needs to know about one exported file. */
export function describeFile(exportDir, relative, ext) {
  const bytes = readFileSync(path.join(exportDir, relative));
  return {
    path: relative.split(path.sep).join("/"),
    hash: createHash("sha256").update(bytes).digest("base64url"),
    key: createHash("md5").update(bytes).digest("hex"),
    contentType: ext
      ? (TYPES[ext.toLowerCase()] ?? "application/octet-stream")
      : "application/javascript",
    ...(ext ? { fileExtension: `.${ext}` } : {}),
  };
}

/**
 * Builds `update.json` from an export and copies the files it names into
 * `<outDir>/<id>/`. Returns the update as written.
 *
 * @param {{
 *   exportDir?: string,
 *   outDir: string,
 *   id: string,
 *   createdAt: string,
 *   message: string,
 *   commit: string | null,
 *   runtimeVersions: { ios?: string | null, android?: string | null },
 *   expoConfig?: unknown,
 *   rollBack?: boolean,
 * }} input
 */
export function packUpdate(input) {
  const platforms = {};
  const folder = path.join(input.outDir, input.id);
  mkdirSync(folder, { recursive: true });

  if (input.rollBack) {
    for (const name of ["ios", "android"]) {
      const runtimeVersion = input.runtimeVersions[name];
      if (runtimeVersion) platforms[name] = { runtimeVersion };
    }
  } else {
    if (!input.exportDir) throw new Error("An update with code needs the folder Expo exported to.");
    const metadata = JSON.parse(readFileSync(path.join(input.exportDir, "metadata.json"), "utf8"));
    for (const name of ["ios", "android"]) {
      const runtimeVersion = input.runtimeVersions[name];
      const files = metadata.fileMetadata?.[name];
      if (!runtimeVersion || !files?.bundle) continue;
      const launchAsset = describeFile(input.exportDir, files.bundle, null);
      const assets = (files.assets ?? []).map((one) =>
        describeFile(input.exportDir, one.path, one.ext),
      );
      platforms[name] = { runtimeVersion, launchAsset, assets };
      for (const one of [launchAsset, ...assets]) {
        const to = path.join(folder, one.path);
        mkdirSync(path.dirname(to), { recursive: true });
        copyFileSync(path.join(input.exportDir, one.path), to);
      }
    }
  }
  if (Object.keys(platforms).length === 0) {
    throw new Error("Nothing to pack: no platform has both a runtime version and exported code.");
  }

  const update = {
    id: input.id,
    createdAt: input.createdAt,
    message: input.message,
    commit: input.commit,
    ...(input.rollBack ? { rollBack: true } : {}),
    platforms,
    ...(input.expoConfig && !input.rollBack ? { expoConfig: input.expoConfig } : {}),
  };
  writeFileSync(path.join(folder, "update.json"), `${JSON.stringify(update, null, 2)}\n`);
  return update;
}
