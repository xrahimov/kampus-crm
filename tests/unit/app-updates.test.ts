/**
 * Updates for installed apps (A-283): what a phone that asks is told, the
 * answer on the wire, the folder the updates lie in (packed by the same
 * script the Mac uses), the counts and the owner's list.
 */
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

import { NextRequest } from "next/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { GET as fileRoute } from "@/app/api/v1/app-updates/assets/[id]/[...path]/route";
import { GET as manifestRoute } from "@/app/api/v1/app-updates/manifest/route";
import { isUpdateId, isUpdatePath, type StoredUpdate } from "@/lib/app-updates";
import {
  appUpdateFile,
  forgetAppUpdates,
  newestUpdateFor,
  storedAppUpdates,
} from "@/server/app-updates";
import { prisma } from "@/server/db/prisma";
import type { Actor } from "@/server/rbac/authorize";
import {
  CHECK_KINDS_A_DAY,
  CHECKS_KEEP_DAYS,
  countUpdateCheck,
  decideUpdate,
  getAppUpdates,
  pruneUpdateChecks,
  updateResponse,
  type UpdateCheck,
} from "@/server/services/system/app-updates.service";

import { packUpdate } from "../../mobile/scripts/update-pack.mjs";

import { DEMO_ORG_ID } from "./support/tenant";

const RUN = String(Date.now() % 100_000).padStart(5, "0");
/** This run's builds: no other test and no real phone has these runtime versions. */
const IOS = `test-${RUN}-ios`;
const ANDROID = `test-${RUN}-android`;
const OLD = "11111111-1111-4111-8111-111111111111";
const NEW = "22222222-2222-4222-8222-222222222222";
const BACK = "33333333-3333-4333-8333-333333333333";
const EMBEDDED = "99999999-9999-4999-8999-999999999999";
const ORIGIN = "https://kampus.test";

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

let root: string;
let exported: string;
let folder: string;
let before: string | undefined;
const CODE = { ios: "// code for iPhone\n", android: "// code for Android\n" };
const PICTURE = Buffer.from("not really a picture");
const pictureName = createHash("md5").update(PICTURE).digest("hex");

/** What `expo export` leaves behind, in small. */
function makeExport(dir: string) {
  for (const name of ["ios", "android"] as const) {
    mkdirSync(path.join(dir, "_expo/static/js", name), { recursive: true });
    writeFileSync(path.join(dir, "_expo/static/js", name, "entry-abc.hbc"), CODE[name]);
  }
  mkdirSync(path.join(dir, "assets"), { recursive: true });
  writeFileSync(path.join(dir, "assets", pictureName), PICTURE);
  const files = (name: string) => ({
    bundle: `_expo/static/js/${name}/entry-abc.hbc`,
    assets: [{ path: `assets/${pictureName}`, ext: "png" }],
  });
  writeFileSync(
    path.join(dir, "metadata.json"),
    JSON.stringify({
      version: 0,
      bundler: "metro",
      fileMetadata: { ios: files("ios"), android: files("android") },
    }),
  );
}

function pack(
  id: string,
  createdAt: string,
  change: Partial<Parameters<typeof packUpdate>[0]> = {},
) {
  const update = packUpdate({
    exportDir: exported,
    outDir: folder,
    id,
    createdAt,
    message: `Update ${id.slice(0, 4)}`,
    commit: "0123456789abcdef0123456789abcdef01234567",
    runtimeVersions: { ios: IOS, android: ANDROID },
    expoConfig: { name: "Kampus" },
    ...change,
  });
  forgetAppUpdates();
  return update;
}

const check = (change: Partial<UpdateCheck> = {}): UpdateCheck => ({
  platform: "ios",
  runtimeVersion: IOS,
  protocolVersion: 1,
  currentUpdateId: EMBEDDED,
  embeddedUpdateId: EMBEDDED,
  origin: ORIGIN,
  ...change,
});

/** The parts of a multipart answer, by name. */
async function parts(response: Response): Promise<Record<string, unknown>> {
  const boundary = /boundary=(.+)$/.exec(response.headers.get("content-type") ?? "")?.[1];
  expect(boundary).toBeTruthy();
  const out: Record<string, unknown> = {};
  for (const piece of (await response.text()).split(`--${boundary}`)) {
    const name = /name="([^"]+)"/.exec(piece)?.[1];
    if (name) out[name] = JSON.parse(piece.slice(piece.indexOf("\r\n\r\n") + 4));
  }
  return out;
}

beforeAll(() => {
  root = mkdtempSync(path.join(os.tmpdir(), "kampus-updates-"));
  exported = path.join(root, "export");
  makeExport(exported);
  before = process.env.APP_UPDATES_DIR;
});
beforeEach(() => {
  // Each test has its own, empty folder of updates.
  folder = mkdtempSync(path.join(root, "served-"));
  process.env.APP_UPDATES_DIR = folder;
  forgetAppUpdates();
});
afterAll(async () => {
  if (before === undefined) delete process.env.APP_UPDATES_DIR;
  else process.env.APP_UPDATES_DIR = before;
  forgetAppUpdates();
  rmSync(root, { recursive: true, force: true });
  await prisma.appUpdateCheck.deleteMany({
    where: { runtimeVersion: { startsWith: `test-${RUN}` } },
  });
});

describe("an update's names (A-283)", () => {
  it("takes a UUID as an update's id and nothing else", () => {
    expect(isUpdateId(NEW)).toBe(true);
    for (const bad of [
      "",
      "..",
      "update",
      "ABCDEF12-2222-4222-8222-222222222222",
      `${NEW}/..`,
      ` ${NEW}`,
    ]) {
      expect(isUpdateId(bad), bad).toBe(false);
    }
  });

  it("takes plain paths inside an update and no way out of it", () => {
    for (const good of ["assets/0a1b2c", "_expo/static/js/ios/entry-abc.hbc", "a.b-c_d"]) {
      expect(isUpdatePath(good), good).toBe(true);
    }
    for (const bad of [
      "",
      "/etc/passwd",
      "../update.json",
      "assets/../../secret",
      "assets//x",
      "assets/.hidden",
      "assets\\x",
      "a b",
      "x".repeat(300),
    ]) {
      expect(isUpdatePath(bad), bad).toBe(false);
    }
  });
});

describe("packing an update and finding it in the folder (A-283)", () => {
  it("packs what Expo exported: code and pictures by platform, with the sums a phone checks", async () => {
    const written = pack(NEW, "2026-12-08T10:00:00.000Z");
    const ios = written.platforms.ios;
    expect(ios && "launchAsset" in ios && ios.launchAsset).toEqual({
      path: "_expo/static/js/ios/entry-abc.hbc",
      hash: createHash("sha256").update(CODE.ios).digest("base64url"),
      key: createHash("md5").update(CODE.ios).digest("hex"),
      contentType: "application/javascript",
    });
    expect(ios && "assets" in ios && ios.assets).toEqual([
      {
        path: `assets/${pictureName}`,
        hash: createHash("sha256").update(PICTURE).digest("base64url"),
        key: pictureName,
        contentType: "image/png",
        fileExtension: ".png",
      },
    ]);
    // The files lie beside update.json, and the server reads the same update back.
    expect(
      readFileSync(path.join(folder, NEW, "_expo/static/js/android/entry-abc.hbc"), "utf8"),
    ).toBe(CODE.android);
    expect(await storedAppUpdates()).toEqual([written]);
  });

  it("packs only the platforms that have a runtime version, and refuses to pack nothing", () => {
    const one = pack(NEW, "2026-12-08T10:00:00.000Z", {
      runtimeVersions: { ios: IOS, android: null },
    });
    expect(Object.keys(one.platforms)).toEqual(["ios"]);
    expect(() => pack(OLD, "2026-12-08T10:00:00.000Z", { runtimeVersions: {} })).toThrow(
      /Nothing to pack/,
    );
  });

  it("lists the newest first and passes over what is not an update", async () => {
    pack(OLD, "2026-12-01T10:00:00.000Z");
    pack(NEW, "2026-12-08T10:00:00.000Z");
    // A folder that is not a UUID, one with a broken file, and one whose file names another update.
    mkdirSync(path.join(folder, "notes"));
    writeFileSync(path.join(folder, "notes", "update.json"), "{}");
    mkdirSync(path.join(folder, BACK));
    writeFileSync(path.join(folder, BACK, "update.json"), "{ half a file");
    const stray = "44444444-4444-4444-8444-444444444444";
    mkdirSync(path.join(folder, stray));
    writeFileSync(
      path.join(folder, stray, "update.json"),
      readFileSync(path.join(folder, NEW, "update.json")),
    );
    forgetAppUpdates();
    expect((await storedAppUpdates()).map((one) => one.id)).toEqual([NEW, OLD]);
  });

  it("passes over an update that is still being copied: a file it lists is not there yet", async () => {
    pack(OLD, "2026-12-01T10:00:00.000Z");
    pack(NEW, "2026-12-08T10:00:00.000Z");
    const picture = path.join(folder, NEW, "assets", pictureName);
    const bytes = readFileSync(picture);
    rmSync(picture);
    forgetAppUpdates();
    expect((await storedAppUpdates()).map((one) => one.id)).toEqual([OLD]);
    writeFileSync(picture, bytes);
    forgetAppUpdates();
    expect((await storedAppUpdates()).map((one) => one.id)).toEqual([NEW, OLD]);
  });

  it("offers nothing when the folder is not there", async () => {
    process.env.APP_UPDATES_DIR = path.join(root, "no-such-folder");
    forgetAppUpdates();
    expect(await storedAppUpdates()).toEqual([]);
  });

  it("refuses an update whose file list points out of its folder", async () => {
    const written = pack(NEW, "2026-12-08T10:00:00.000Z");
    const ios = written.platforms.ios;
    if (!ios || !("launchAsset" in ios)) throw new Error("no code");
    ios.launchAsset.path = "../../../etc/passwd";
    writeFileSync(path.join(folder, NEW, "update.json"), JSON.stringify(written));
    forgetAppUpdates();
    expect(await storedAppUpdates()).toEqual([]);
  });

  it("serves only the files an update lists", async () => {
    pack(NEW, "2026-12-08T10:00:00.000Z");
    const code = await appUpdateFile(NEW, "_expo/static/js/ios/entry-abc.hbc");
    expect(code?.contentType).toBe("application/javascript");
    expect(code?.size).toBe(CODE.ios.length);
    expect(await new Response(code?.stream).text()).toBe(CODE.ios);
    const picture = await appUpdateFile(NEW, `assets/${pictureName}`);
    expect(picture?.contentType).toBe("image/png");
    await picture?.stream.cancel();

    // The update's own description, a file nobody listed, a way out, another update: none of them.
    writeFileSync(path.join(folder, NEW, "secret.txt"), "not part of the update");
    for (const [id, asked] of [
      [NEW, "update.json"],
      [NEW, "secret.txt"],
      [NEW, "../update.json"],
      [NEW, `../${NEW}/update.json`],
      [OLD, "_expo/static/js/ios/entry-abc.hbc"],
      ["..", "update.json"],
    ] as Array<[string, string]>) {
      expect(await appUpdateFile(id, asked), `${id} ${asked}`).toBeNull();
    }
  });
});

describe("what a phone that asks is told (A-283)", () => {
  let updates: StoredUpdate[];
  beforeEach(async () => {
    pack(OLD, "2026-12-01T10:00:00.000Z");
    pack(NEW, "2026-12-08T10:00:00.000Z");
    updates = await storedAppUpdates();
  });

  it("offers the newest update made for the phone's build, with its files' addresses", () => {
    const answer = decideUpdate(check(), updates);
    if (answer.kind !== "update") throw new Error(`answered ${answer.kind}`);
    expect(answer.manifest).toMatchObject({
      id: NEW,
      createdAt: "2026-12-08T10:00:00.000Z",
      runtimeVersion: IOS,
      launchAsset: {
        contentType: "application/javascript",
        url: `${ORIGIN}/api/v1/app-updates/assets/${NEW}/_expo/static/js/ios/entry-abc.hbc`,
      },
      assets: [
        {
          key: pictureName,
          contentType: "image/png",
          fileExtension: ".png",
          url: `${ORIGIN}/api/v1/app-updates/assets/${NEW}/assets/${pictureName}`,
        },
      ],
      metadata: {},
      extra: { expoClient: { name: "Kampus" } },
    });
    // Android gets Android's code.
    const android = decideUpdate(check({ platform: "android", runtimeVersion: ANDROID }), updates);
    expect(android.kind === "update" && android.manifest.launchAsset.url).toContain("/js/android/");
  });

  it("says there is nothing new to a phone that already runs the newest", () => {
    expect(decideUpdate(check({ currentUpdateId: NEW }), updates)).toEqual({ kind: "nothing" });
    // A phone on the older update is offered the newer one.
    expect(decideUpdate(check({ currentUpdateId: OLD }), updates).kind).toBe("update");
  });

  it("says there is nothing new to another build: its native code differs, it waits for the store", () => {
    expect(decideUpdate(check({ runtimeVersion: "another-build" }), updates)).toEqual({
      kind: "nothing",
    });
    // iPhone's build number on Android is another build too.
    expect(decideUpdate(check({ platform: "android" }), updates)).toEqual({ kind: "nothing" });
    expect(newestUpdateFor(updates, "ios", IOS)?.id).toBe(NEW);
    expect(newestUpdateFor(updates, "ios", "another-build")).toBeNull();
  });

  it("refuses a request that names no platform or no build", () => {
    expect(decideUpdate(check({ platform: "windows" }), updates)).toMatchObject({
      kind: "refused",
      status: 400,
    });
    expect(decideUpdate(check({ platform: null }), updates)).toMatchObject({ status: 400 });
    expect(decideUpdate(check({ runtimeVersion: null }), updates)).toMatchObject({ status: 400 });
  });

  it("tells the oldest apps 'not found' where newer ones are told 'nothing new'", () => {
    expect(
      decideUpdate(check({ protocolVersion: 0, currentUpdateId: NEW }), updates),
    ).toMatchObject({
      kind: "refused",
      status: 404,
    });
  });

  it("sends phones back to their store build's code once a roll-back is the newest", async () => {
    pack(BACK, "2026-12-09T10:00:00.000Z", { rollBack: true });
    updates = await storedAppUpdates();
    expect(updates[0]).toMatchObject({
      id: BACK,
      rollBack: true,
      platforms: { ios: { runtimeVersion: IOS } },
    });
    expect(updates[0]?.expoConfig).toBeUndefined();

    // A phone on an update goes back; a phone on its own code has nowhere to go back to.
    expect(decideUpdate(check({ currentUpdateId: NEW }), updates)).toEqual({
      kind: "rollBack",
      commitTime: "2026-12-09T10:00:00.000Z",
    });
    expect(decideUpdate(check(), updates)).toEqual({ kind: "nothing" });
    expect(decideUpdate(check({ currentUpdateId: null, embeddedUpdateId: null }), updates)).toEqual(
      {
        kind: "nothing",
      },
    );
    // A newer update after the roll-back is offered again.
    const later = "55555555-5555-4555-8555-555555555555";
    pack(later, "2026-12-10T10:00:00.000Z");
    const again = decideUpdate(check(), await storedAppUpdates());
    expect(again.kind === "update" && again.manifest.id).toBe(later);
  });
});

describe("the answer on the wire (A-283)", () => {
  it("sends an update as a manifest part and an extensions part, with the protocol's headers", async () => {
    pack(NEW, "2026-12-08T10:00:00.000Z");
    const response = updateResponse(decideUpdate(check(), await storedAppUpdates()), 1);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toMatch(/^multipart\/mixed; boundary=/);
    expect(response.headers.get("expo-protocol-version")).toBe("1");
    expect(response.headers.get("expo-sfv-version")).toBe("0");
    expect(response.headers.get("cache-control")).toBe("private, max-age=0");
    const sent = await parts(response);
    expect(Object.keys(sent)).toEqual(["manifest", "extensions"]);
    expect(sent.manifest).toMatchObject({ id: NEW, runtimeVersion: IOS });
    expect(sent.extensions).toEqual({ assetRequestHeaders: {} });
  });

  it("sends 'nothing new' and 'go back' as directives", async () => {
    expect(await parts(updateResponse({ kind: "nothing" }, 1))).toEqual({
      directive: { type: "noUpdateAvailable" },
    });
    expect(
      await parts(updateResponse({ kind: "rollBack", commitTime: "2026-12-09T10:00:00.000Z" }, 1)),
    ).toEqual({
      directive: {
        type: "rollBackToEmbedded",
        parameters: { commitTime: "2026-12-09T10:00:00.000Z" },
      },
    });
  });

  it("sends a refusal as plain JSON with its status", async () => {
    const response = updateResponse(
      { kind: "refused", status: 404, reason: "No update available." },
      0,
    );
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "No update available." });
  });

  it("answers a phone over the two addresses: the manifest, then a file that matches its sum", async () => {
    pack(NEW, "2026-12-08T10:00:00.000Z");
    const asked = await manifestRoute(
      new NextRequest("http://localhost/api/v1/app-updates/manifest", {
        headers: {
          host: "kampus.test",
          "expo-platform": "android",
          "expo-runtime-version": ANDROID,
          "expo-protocol-version": "1",
          "expo-current-update-id": EMBEDDED,
          "expo-embedded-update-id": EMBEDDED,
        },
      }),
    );
    expect(asked.status).toBe(200);
    const manifest = (await parts(asked)).manifest as {
      launchAsset: { url: string; hash: string };
    };
    const address = new URL(manifest.launchAsset.url);
    expect(address.host).toBe("kampus.test");
    const [, id, ...rest] = address.pathname.replace("/api/v1/app-updates/assets", "").split("/");
    const file = await fileRoute(new NextRequest(address), {
      params: Promise.resolve({ id: id ?? "", path: rest }),
    });
    expect(file.status).toBe(200);
    expect(file.headers.get("cache-control")).toContain("immutable");
    const bytes = Buffer.from(await file.arrayBuffer());
    expect(createHash("sha256").update(bytes).digest("base64url")).toBe(manifest.launchAsset.hash);

    // Behind the proxy the phone's own https is what the files are offered over.
    const proxied = await manifestRoute(
      new NextRequest("http://app:3000/api/v1/app-updates/manifest", {
        headers: {
          "x-forwarded-host": "kampus.center",
          "x-forwarded-proto": "https",
          "expo-platform": "ios",
          "expo-runtime-version": IOS,
          "expo-protocol-version": "1",
        },
      }),
    );
    const offered = (await parts(proxied)).manifest as { launchAsset: { url: string } };
    expect(offered.launchAsset.url).toMatch(
      new RegExp(`^https://kampus\\.center/api/v1/app-updates/assets/${NEW}/`),
    );

    // A file the update does not list is not there; a request without a platform is refused.
    const missing = await fileRoute(new NextRequest("http://localhost/x"), {
      params: Promise.resolve({ id: NEW, path: ["update.json"] }),
    });
    expect(missing.status).toBe(404);
    const bare = await manifestRoute(
      new NextRequest("http://localhost/api/v1/app-updates/manifest"),
    );
    expect(bare.status).toBe(400);
  });
});

describe("the counts and the owner's list (A-283)", () => {
  /** A quiet week long ago, so the list holds this test's phones only. */
  const day = (n: number) => new Date(Date.UTC(2021, 4, n, 12));

  it("counts starts by day, build and update, and shows the owner what installed apps run", async () => {
    pack(OLD, "2026-12-01T10:00:00.000Z");
    pack(NEW, "2026-12-08T10:00:00.000Z", { runtimeVersions: { ios: IOS, android: null } });

    // iPhone: two starts on the store build's code, three on the newest update, one on the older.
    await countUpdateCheck(check(), prisma, day(10));
    await countUpdateCheck(
      check({ currentUpdateId: null, embeddedUpdateId: null }),
      prisma,
      day(10),
    );
    for (let i = 0; i < 3; i++)
      await countUpdateCheck(check({ currentUpdateId: NEW }), prisma, day(11));
    await countUpdateCheck(check({ currentUpdateId: OLD }), prisma, day(11));
    // Android: one start, on the only update made for it.
    await countUpdateCheck(
      check({ platform: "android", runtimeVersion: ANDROID, currentUpdateId: OLD }),
      prisma,
      day(12),
    );
    // A build no update was made for, an id that is nobody's update, and a request that names no build.
    await countUpdateCheck(check({ runtimeVersion: `test-${RUN}-older` }), prisma, day(12));
    await countUpdateCheck(check({ currentUpdateId: "<script>" }), prisma, day(12));
    await countUpdateCheck(check({ platform: "windows" }), prisma, day(12));
    await countUpdateCheck(check({ runtimeVersion: null }), prisma, day(12));
    // Before the week: not counted.
    await countUpdateCheck(check(), prisma, day(1));

    const rows = await prisma.appUpdateCheck.findMany({
      where: { runtimeVersion: IOS, day: "2021-05-10" },
    });
    expect(rows.map((row) => [row.updateId, row.count])).toEqual([["", 2]]);
    expect(
      await prisma.appUpdateCheck.count({ where: { runtimeVersion: IOS, updateId: "other" } }),
    ).toBe(1);

    const list = await getAppUpdates(owner, prisma, day(13));
    expect(list.days).toBe(7);
    expect(list.updates).toEqual([
      {
        id: NEW,
        createdAt: "2026-12-08T10:00:00.000Z",
        message: "Update 2222",
        commit: "0123456789abcdef0123456789abcdef01234567",
        rollBack: false,
        platforms: [{ platform: "ios", runtimeVersion: IOS }],
        starts: 3,
      },
      {
        id: OLD,
        createdAt: "2026-12-01T10:00:00.000Z",
        message: "Update 1111",
        commit: "0123456789abcdef0123456789abcdef01234567",
        rollBack: false,
        platforms: [
          { platform: "ios", runtimeVersion: IOS },
          { platform: "android", runtimeVersion: ANDROID },
        ],
        starts: 2,
      },
    ]);
    const mine = list.builds.filter((build) => build.runtimeVersion.startsWith(`test-${RUN}`));
    expect(mine).toEqual([
      { platform: "ios", runtimeVersion: IOS, starts: 7, onNewest: 3, newestId: NEW },
      { platform: "android", runtimeVersion: ANDROID, starts: 1, onNewest: 1, newestId: OLD },
      {
        platform: "ios",
        runtimeVersion: `test-${RUN}-older`,
        starts: 1,
        onNewest: 0,
        newestId: null,
      },
    ]);
  });

  it("after a roll-back, counts the phones back on their store build's code as up to date", async () => {
    pack(NEW, "2026-12-08T10:00:00.000Z");
    pack(BACK, "2026-12-09T10:00:00.000Z", { rollBack: true });
    const build = `test-${RUN}-back`;
    for (const update of [NEW, BACK]) {
      const file = path.join(folder, update, "update.json");
      writeFileSync(file, readFileSync(file, "utf8").replaceAll(IOS, build));
    }
    forgetAppUpdates();
    await countUpdateCheck(check({ runtimeVersion: build }), prisma, day(20));
    await countUpdateCheck(check({ runtimeVersion: build }), prisma, day(20));
    await countUpdateCheck(check({ runtimeVersion: build, currentUpdateId: NEW }), prisma, day(20));

    const list = await getAppUpdates(owner, prisma, day(21));
    expect(list.updates[0]).toMatchObject({ id: BACK, rollBack: true, starts: 0 });
    expect(list.updates[0]?.platforms).toContainEqual({ platform: "ios", runtimeVersion: build });
    expect(list.builds.find((one) => one.runtimeVersion === build)).toEqual({
      platform: "ios",
      runtimeVersion: build,
      starts: 3,
      onNewest: 2,
      newestId: BACK,
    });
  });

  it("keeps a bounded number of lines a day, whatever builds are named", async () => {
    const at = new Date(Date.UTC(2021, 9, 5, 12));
    const day = at.toISOString().slice(0, 10);
    await prisma.appUpdateCheck.deleteMany({ where: { day } });
    await prisma.appUpdateCheck.createMany({
      data: Array.from({ length: CHECK_KINDS_A_DAY - 1 }, (_, n) => ({
        day,
        platform: "ios",
        runtimeVersion: `test-${RUN}-fill-${n}`,
        count: 1,
      })),
    });
    // One more kind fits, the next does not; a kind that has its line is still counted.
    await countUpdateCheck(check({ runtimeVersion: `test-${RUN}-last` }), prisma, at);
    await countUpdateCheck(check({ runtimeVersion: `test-${RUN}-over` }), prisma, at);
    await countUpdateCheck(check({ runtimeVersion: `test-${RUN}-last` }), prisma, at);
    // A name no build of ours could have is not counted at all.
    await countUpdateCheck(check({ runtimeVersion: "x".repeat(65) }), prisma, at);
    await countUpdateCheck(check({ runtimeVersion: "a b" }), prisma, at);
    expect(await prisma.appUpdateCheck.count({ where: { day } })).toBe(CHECK_KINDS_A_DAY);
    const last = await prisma.appUpdateCheck.findMany({
      where: { day, runtimeVersion: `test-${RUN}-last` },
    });
    expect(last.map((row) => row.count)).toEqual([2]);
  });

  it("is the site owner's page only", async () => {
    await expect(getAppUpdates({ ...owner, isSiteOwner: false })).rejects.toMatchObject({
      status: 403,
    });
  });

  it("drops counts older than a month", async () => {
    const build = `test-${RUN}-prune`;
    const now = new Date(Date.UTC(2021, 7, 31, 12));
    const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 3_600_000);
    await countUpdateCheck(check({ runtimeVersion: build }), prisma, daysAgo(CHECKS_KEEP_DAYS + 1));
    await countUpdateCheck(check({ runtimeVersion: build }), prisma, daysAgo(CHECKS_KEEP_DAYS - 1));
    expect(await pruneUpdateChecks(prisma, now)).toBeGreaterThanOrEqual(1);
    const left = await prisma.appUpdateCheck.findMany({ where: { runtimeVersion: build } });
    expect(left.map((row) => row.day)).toEqual([
      daysAgo(CHECKS_KEEP_DAYS - 1)
        .toISOString()
        .slice(0, 10),
    ]);
  });
});
