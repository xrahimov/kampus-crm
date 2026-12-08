/*
 * Updates that reach installed apps without a store build (A-283): what one
 * update is on disk, shared by the script that packs it on the Mac
 * (`mobile/scripts/make-update.mjs` writes this file's shape as `update.json`)
 * and the server that hands it to phones.
 *
 * An update is the app's own JavaScript and pictures, built again. It fits
 * only the native build it was made for, named by `runtimeVersion`; a phone
 * with another build is told there is nothing new.
 */

export const UPDATE_PLATFORMS = ["ios", "android"] as const;
export type UpdatePlatform = (typeof UPDATE_PLATFORMS)[number];

/** One file of an update, as the phone needs it described. */
export interface UpdateFile {
  /** Where the file lies inside the update's folder: "assets/0a32…", "_expo/static/js/ios/entry-….hbc". */
  path: string;
  /** SHA-256 of the file, Base64URL: the phone checks what it downloaded against it. */
  hash: string;
  /** MD5 of the file, hex: the name the app's code knows the file by. */
  key: string;
  contentType: string;
  /** ".png"; left out for the code itself. */
  fileExtension?: string;
}

export interface UpdatePlatformFiles {
  runtimeVersion: string;
  /** The app's code. */
  launchAsset: UpdateFile;
  /** Pictures and fonts. */
  assets: UpdateFile[];
}

/** `update.json` in an update's folder. */
export interface StoredUpdate {
  /** A UUID; also the folder's name. */
  id: string;
  /** ISO time. A phone takes the newest update that fits it. */
  createdAt: string;
  /** What the update changes, in a sentence, for the site owner's list. */
  message: string;
  /** The commit it was built from. */
  commit: string | null;
  /**
   * An update that carries no code: it sends phones back to the code their store
   * build came with. `platforms` then holds only each platform's runtime version.
   */
  rollBack?: boolean;
  platforms: Partial<Record<UpdatePlatform, UpdatePlatformFiles | { runtimeVersion: string }>>;
  /** The app's public configuration at the time, which the app reads back at run time. */
  expoConfig?: unknown;
}

/** An update's folder name and id: a UUID, nothing else. */
export function isUpdateId(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value);
}

/** A file's path inside an update: plain names joined by "/", no way up and out. */
export function isUpdatePath(value: string): boolean {
  return (
    value.length > 0 &&
    value.length < 300 &&
    value.split("/").every((part) => /^[A-Za-z0-9_][A-Za-z0-9._-]*$/.test(part))
  );
}

/** Whether a platform's entry carries code, or only names the build (a roll-back). */
export function hasCode(
  files: UpdatePlatformFiles | { runtimeVersion: string } | undefined,
): files is UpdatePlatformFiles {
  return Boolean(files && "launchAsset" in files && files.launchAsset);
}
