#!/usr/bin/env node
// @ts-check
/*
 * Makes an update for installed apps (A-283): the app's JavaScript and
 * pictures, built again from this checkout, packed into one folder that is
 * then copied to the Kampus server (docs/DEPLOY.md, "Updates for installed
 * apps"). Phones take it the next time the app starts.
 *
 *   node scripts/make-update.mjs --message "The gradebook's header no longer overlaps"
 *   node scripts/make-update.mjs --roll-back --message "Back to the store build's code"
 *
 * Run from `mobile/`, on a clean checkout of the commit to send, with no
 * EXPO_PUBLIC_API_URL: an update is for the apps people have, which talk to
 * the live site. An update fits only builds with the same native code; the
 * runtime versions printed at the end must be the ones the store builds were
 * made with (the build logs print them), or phones will be told there is
 * nothing new.
 *
 * Give the store builds' runtime versions to be stopped before a wrong one goes out:
 *   --for-ios 7f54… --for-android bf1c…
 *
 * To try an update on a test build first, make both with the same
 * EXPO_PUBLIC_API_URL and KAMPUS_UPDATES_URL and add --test-server here.
 */
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

import { packUpdate } from "./update-pack.mjs";

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name) => {
  const at = args.indexOf(`--${name}`);
  return at >= 0 ? args[at + 1] : undefined;
};
const run = (command, commandArgs) =>
  execFileSync(command, commandArgs, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
const fail = (text) => {
  console.error(`\n${text}\n`);
  process.exit(1);
};

const message = value("message");
if (!message) fail('Say what the update changes: --message "…"');
if (process.env.EXPO_PUBLIC_API_URL && !flag("test-server")) {
  fail(
    "EXPO_PUBLIC_API_URL is set: an update is for the apps that talk to the live site. Unset it.",
  );
}
const dirty = run("git", ["status", "--porcelain", "--", "..", ":(exclude)../mobile/dist"]).trim();
if (dirty && !flag("allow-dirty")) {
  fail(
    `The checkout has changes that are not committed:\n${dirty}\nCommit or drop them, so the update is a commit anyone can find.`,
  );
}
const commit = run("git", ["rev-parse", "HEAD"]).trim();
const outDir = path.resolve(value("out") ?? path.join(os.homedir(), "Desktop", "kampus-updates"));
const rollBack = flag("roll-back");

/** The native build this checkout would make, per platform. */
const runtimeVersions = {};
for (const platform of ["ios", "android"]) {
  const said = JSON.parse(
    run("npx", ["expo-updates", "runtimeversion:resolve", "--platform", platform]),
  );
  runtimeVersions[platform] = said.runtimeVersion ?? null;
}
// The store builds' own runtime versions, when given: an update that would not fit them is not made.
for (const platform of ["ios", "android"]) {
  const expected = value(`for-${platform}`);
  if (expected && expected !== runtimeVersions[platform]) {
    fail(
      `This checkout makes ${platform} runtime version ${runtimeVersions[platform]}, not ${expected}.\n` +
        "Its native code differs from that build's: the change needs a store build, not an update.",
    );
  }
}
if (!runtimeVersions.ios && !runtimeVersions.android) {
  fail("No runtime version could be worked out. Is expo-updates configured in app.config.ts?");
}

let exportDir;
let expoConfig;
if (!rollBack) {
  exportDir = mkdtempSync(path.join(os.tmpdir(), "kampus-update-"));
  execFileSync(
    "npx",
    ["expo", "export", "--platform", "ios", "--platform", "android", "--output-dir", exportDir],
    { stdio: "inherit" },
  );
  expoConfig = JSON.parse(run("npx", ["expo", "config", "--type", "public", "--json"]));
}

const update = packUpdate({
  exportDir,
  outDir,
  id: randomUUID(),
  createdAt: new Date().toISOString(),
  message,
  commit,
  runtimeVersions,
  expoConfig,
  rollBack,
});
if (exportDir) rmSync(exportDir, { recursive: true, force: true });

console.log(`\n${rollBack ? "Roll-back" : "Update"} ${update.id}`);
console.log(`  ${message}`);
console.log(`  commit ${commit}`);
for (const [platform, files] of Object.entries(update.platforms)) {
  const count = "assets" in files ? `, ${files.assets.length} pictures and fonts` : "";
  console.log(`  ${platform}: runtime version ${files.runtimeVersion}${count}`);
}
console.log(`\nFolder: ${path.join(outDir, update.id)}`);
console.log(
  'Copy it to the server\'s app-updates folder (docs/DEPLOY.md, "Updates for installed apps").',
);
