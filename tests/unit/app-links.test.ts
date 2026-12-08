/**
 * Kampus addresses the phone app opens itself (A-281): how an address is read,
 * and the two files the site publishes for Apple and Google.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

import { GET as androidRoute } from "@/app/api/v1/public/app-links/android/route";
import { GET as appleRoute } from "@/app/api/v1/public/app-links/apple/route";
import {
  ANDROID_PACKAGE,
  APPLE_APP_ID,
  androidAssetLinks,
  androidLinkPatterns,
  appLink,
  appleAssociation,
  certFingerprints,
} from "@/lib/app-links";

const TOKEN = "Abcdefgh_ijklmnop-1234";
const GROUP = "cmb1x2y3z4a5b6c7d8e9f0g1h";
const CERT = Array.from({ length: 32 }, (_, i) => (i + 16).toString(16).toUpperCase()).join(":");

afterEach(() => vi.unstubAllEnvs());

describe("reading an address", () => {
  it("knows a student's personal page, bare and under each language", () => {
    for (const path of [`/class/${TOKEN}`, `/uz/class/${TOKEN}`, `/ru/class/${TOKEN}/`]) {
      expect(appLink(path)).toEqual({ kind: "class", token: TOKEN, paid: false });
    }
    expect(appLink(`https://kampus.center/en/class/${TOKEN}#money`)).toEqual({
      kind: "class",
      token: TOKEN,
      paid: false,
    });
  });

  it("sees the way back from a payment", () => {
    expect(appLink(`https://kampus.center/class/${TOKEN}?paid=ord_1`)).toMatchObject({
      paid: true,
    });
    expect(appLink(`/class/${TOKEN}?x=1&paid`)).toMatchObject({ paid: true });
    expect(appLink(`/class/${TOKEN}?unpaid=1`)).toMatchObject({ paid: false });
  });

  it("knows a group's lesson link", () => {
    expect(appLink(`/student/lesson/${GROUP}`)).toEqual({ kind: "lesson", groupId: GROUP });
    expect(appLink(`https://kampus.center/uz/student/lesson/${GROUP}?from=tg`)).toEqual({
      kind: "lesson",
      groupId: GROUP,
    });
  });

  it("leaves everything else to the browser", () => {
    for (const address of [
      null,
      undefined,
      "",
      "/",
      "/uz/login",
      `/class/trial/${TOKEN}`,
      "/class/short",
      `/class/${TOKEN}/homework`,
      `/de/class/${TOKEN}`,
      "/student/lesson/not-an-id",
      "/student",
      `https://kampus.center/app/groups/${GROUP}`,
    ]) {
      expect(appLink(address)).toBeNull();
    }
  });
});

describe("the file Apple reads", () => {
  const details = appleAssociation().applinks.details;
  const components = details[0]!.components as Array<{ "/": string; exclude?: boolean }>;

  it("names the app by kai's team and the app's identifier", () => {
    expect(details).toHaveLength(1);
    expect(details[0]!.appIDs).toEqual([APPLE_APP_ID]);
    expect(APPLE_APP_ID).toBe("3Z948P849A.center.kampus.app");
  });

  it("claims personal pages and lesson links in every language", () => {
    const open = components.filter((c) => !c.exclude).map((c) => c["/"]);
    expect(open).toEqual([
      "/class/*",
      "/uz/class/*",
      "/ru/class/*",
      "/en/class/*",
      "/student/lesson/*",
      "/uz/student/lesson/*",
      "/ru/student/lesson/*",
      "/en/student/lesson/*",
    ]);
  });

  it("puts a lead's trial lesson, which stays in the browser, before the rule that would take it", () => {
    const firstOpen = components.findIndex((c) => !c.exclude);
    const excluded = components.slice(0, firstOpen);
    expect(excluded.map((c) => c["/"])).toEqual([
      "/class/trial/*",
      "/uz/class/trial/*",
      "/ru/class/trial/*",
      "/en/class/trial/*",
    ]);
    expect(components.slice(firstOpen).every((c) => !c.exclude)).toBe(true);
  });

  it("is served to anyone, without a sign-in", async () => {
    const response = appleRoute();
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(await response.json()).toEqual(appleAssociation());
  });
});

describe("the file Google reads", () => {
  it("asks Android for the same paths, in the manifest's pattern language", () => {
    expect(androidLinkPatterns()).toEqual([
      "/class/.*",
      "/uz/class/.*",
      "/ru/class/.*",
      "/en/class/.*",
      "/student/lesson/.*",
      "/uz/student/lesson/.*",
      "/ru/student/lesson/.*",
      "/en/student/lesson/.*",
    ]);
  });

  it("reads fingerprints out of the setting and drops what is not one", () => {
    expect(certFingerprints(undefined)).toEqual([]);
    expect(certFingerprints("")).toEqual([]);
    expect(certFingerprints(`${CERT.toLowerCase()}, ${CERT}\nnot-a-fingerprint;AA:BB`)).toEqual([
      CERT,
    ]);
    const second = CERT.replace(/^10/, "FF");
    expect(certFingerprints(`${CERT} ${second}`)).toEqual([CERT, second]);
  });

  it("names the app by the certificate its installed copies are signed with", () => {
    expect(androidAssetLinks([CERT])).toEqual([
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: ANDROID_PACKAGE,
          sha256_cert_fingerprints: [CERT],
        },
      },
    ]);
    expect(ANDROID_PACKAGE).toBe("center.kampus.app");
  });

  it("answers with an empty list until the certificate is set, so Android keeps the browser", async () => {
    vi.stubEnv("ANDROID_APP_CERTS", "");
    const response = androidRoute();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  it("answers with the app once the certificate is set", async () => {
    vi.stubEnv("ANDROID_APP_CERTS", CERT);
    const response = androidRoute();
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(await response.json()).toEqual(androidAssetLinks([CERT]));
  });
});
