/*
 * Kampus addresses the phone app opens itself (A-281).
 *
 * Two kinds of address reach people outside Kampus, by SMS, Telegram or a
 * teacher's paste: a student's personal page, `/class/<token>`, and a group's
 * lesson link, `/student/lesson/<groupId>` (A-195). With the app installed the
 * phone hands those two to the app instead of the browser. This file is the one
 * description of them: the site publishes it to Apple and Google (the two
 * files under `/.well-known/`), the app's build claims the same paths, and the
 * app reads an incoming address with `appLink`.
 *
 * Everything else stays the browser's, the trial lesson of a lead included:
 * a lead has no sign-in and no app.
 */

import { lessonLinkGroupId } from "./lesson-link";

/** kai's Apple team and the app's identifier: printed in every signed app, not a secret. */
export const APPLE_APP_ID = "3Z948P849A.center.kampus.app";
export const ANDROID_PACKAGE = "center.kampus.app";

/** The languages an address may start with. */
const LOCALES = ["uz", "ru", "en"] as const;

export type AppLink =
  /** A student's personal page; `paid` when the address is the way back from Payme or Click. */
  | { kind: "class"; token: string; paid: boolean }
  /** A group's lesson link: whoever opens it signs in first. */
  | { kind: "lesson"; groupId: string };

/** A personal page's token: 16 or more letters, digits, `-` and `_`. The word "trial" is a lead's lesson. */
const CLASS = /^\/(?:(?:uz|ru|en)\/)?class\/([A-Za-z0-9_-]{16,})$/;

/**
 * What an address means to the app, or null when it is the browser's.
 * Takes a whole address ("https://kampus.center/uz/class/abc?paid=1") or the
 * part after the host.
 */
export function appLink(address: string | null | undefined): AppLink | null {
  if (!address) return null;
  const local = address.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/?#]*/i, "");
  const [beforeHash = ""] = local.split("#");
  const [rawPath = "", query = ""] = beforeHash.split("?");
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;

  const page = CLASS.exec(path);
  if (page) {
    const paid = query.split("&").some((part) => part === "paid" || part.startsWith("paid="));
    return { kind: "class", token: page[1]!, paid };
  }
  const groupId = lessonLinkGroupId(path);
  return groupId ? { kind: "lesson", groupId } : null;
}

/** Each path as iOS and Android should see it: bare, and under every language. */
function everyLanguage(path: string): string[] {
  return [path, ...LOCALES.map((locale) => `/${locale}${path}`)];
}

/**
 * The file Apple reads at `/.well-known/apple-app-site-association`. The
 * first rule that fits an address wins, so what the app must leave alone
 * comes first.
 */
export function appleAssociation() {
  return {
    applinks: {
      details: [
        {
          appIDs: [APPLE_APP_ID],
          components: [
            ...everyLanguage("/class/trial/*").map((path) => ({ "/": path, exclude: true })),
            ...everyLanguage("/class/*").map((path) => ({ "/": path })),
            ...everyLanguage("/student/lesson/*").map((path) => ({ "/": path })),
          ],
        },
      ],
    },
  };
}

/** The paths the Android build asks for, in the manifest's own pattern language (`.*` is "anything"). */
export function androidLinkPatterns(): string[] {
  return [...everyLanguage("/class/.*"), ...everyLanguage("/student/lesson/.*")];
}

const FINGERPRINT = /^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/;

/** The fingerprints in a setting: separated by commas, spaces or new lines; anything else is dropped. */
export function certFingerprints(setting: string | null | undefined): string[] {
  const found = (setting ?? "")
    .split(/[\s,;]+/)
    .map((one) => one.trim().toUpperCase())
    .filter((one) => FINGERPRINT.test(one));
  return [...new Set(found)];
}

/**
 * The file Google reads at `/.well-known/assetlinks.json`: the app that may
 * open Kampus addresses, named by the certificate its installed copies are
 * signed with. With no certificate the list is empty and Android keeps
 * opening the browser, as before.
 */
export function androidAssetLinks(fingerprints: string[]) {
  if (fingerprints.length === 0) return [];
  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: ANDROID_PACKAGE,
        sha256_cert_fingerprints: fingerprints,
      },
    },
  ];
}
