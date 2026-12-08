import * as WebBrowser from "expo-web-browser";
import { Linking, Platform } from "react-native";

import { androidLinkPatterns } from "@kampus/lib/app-links";

import appConfig from "../../../../app.config";
import { redirectSystemPath } from "../../../app/+native-intent";
import {
  forgetLink,
  isSitePath,
  keepLink,
  notePaying,
  openInBrowser,
  resetLinks,
  systemPath,
  waitingLink,
} from "../incoming";

jest.mock("expo-web-browser", () => ({
  openBrowserAsync: jest.fn(() => Promise.resolve({ type: "opened" })),
  dismissBrowser: jest.fn(() => Promise.resolve({ type: "dismiss" })),
}));

/*
 * Kampus addresses that reach the app (A-281): what the router is told to
 * open, the link that waits for a sign-in, and the page handed to the browser.
 */

const TOKEN = "Abcdefgh_ijklmnop-1234";
const GROUP = "cmb1x2y3z4a5b6c7d8e9f0g1h";
const browser = jest.mocked(WebBrowser);

beforeEach(() => {
  resetLinks();
  jest.clearAllMocks();
});
afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

describe("an address the phone hands over", () => {
  it("turns a Kampus web address into the link screen, with its question part", () => {
    expect(systemPath(`https://kampus.center/uz/class/${TOKEN}`, true)).toBe(
      `/link?to=${encodeURIComponent(`/uz/class/${TOKEN}`)}`,
    );
    expect(systemPath(`https://kampus.center/student/lesson/${GROUP}?x=1#top`, false)).toBe(
      `/link?to=${encodeURIComponent(`/student/lesson/${GROUP}?x=1`)}`,
    );
  });

  it("sends a web address it has no screen for to the link screen too, which opens the browser", () => {
    expect(systemPath("https://kampus.center/class/trial/abc", false)).toBe(
      `/link?to=${encodeURIComponent("/class/trial/abc")}`,
    );
    expect(systemPath("https://kampus.center", true)).toBe("/link?to=%2F");
  });

  it("leaves the app's own links as they are", () => {
    expect(systemPath("kampus://shortcut/start-lesson", false)).toBe(
      "kampus://shortcut/start-lesson",
    );
    expect(systemPath("/student", true)).toBe("/student");
  });

  it("stays on the Pay page when the provider sends the person back while it waits", () => {
    jest.replaceProperty(Platform, "OS", "ios");
    notePaying(TOKEN);
    expect(systemPath(`https://kampus.center/class/${TOKEN}?paid=ord1`, false)).toBeNull();
    // The provider's page was a sheet over the app on an iPhone: it is put away.
    expect(browser.dismissBrowser).toHaveBeenCalled();
  });

  it("opens the student's page for a payment the app was not waiting for", () => {
    const opened = `/link?to=${encodeURIComponent(`/class/${TOKEN}?paid=ord1`)}`;
    expect(systemPath(`https://kampus.center/class/${TOKEN}?paid=ord1`, false)).toBe(opened);
    notePaying("another-students-token-000");
    expect(systemPath(`https://kampus.center/class/${TOKEN}?paid=ord1`, false)).toBe(opened);
    // An app that was started by the address has no Pay page behind it.
    notePaying(TOKEN);
    expect(systemPath(`https://kampus.center/class/${TOKEN}?paid=ord1`, true)).toBe(opened);
    expect(browser.dismissBrowser).not.toHaveBeenCalled();
  });

  it("is what the router asks", () => {
    expect(
      redirectSystemPath({ path: `https://kampus.center/class/${TOKEN}`, initial: true }),
    ).toBe(`/link?to=${encodeURIComponent(`/class/${TOKEN}`)}`);
  });
});

describe("a link that waits for the sign-in", () => {
  it("is kept, read as often as asked, and forgotten when it is answered", () => {
    expect(waitingLink()).toBeNull();
    keepLink(`/student/lesson/${GROUP}`);
    expect(waitingLink()).toBe(`/student/lesson/${GROUP}`);
    expect(waitingLink()).toBe(`/student/lesson/${GROUP}`);
    forgetLink();
    expect(waitingLink()).toBeNull();
  });

  it("is not obeyed long after it was opened", () => {
    jest.useFakeTimers({ now: new Date("2026-12-08T10:00:00Z") });
    keepLink(`/student/lesson/${GROUP}`);
    jest.setSystemTime(new Date("2026-12-08T10:09:00Z"));
    expect(waitingLink()).toBe(`/student/lesson/${GROUP}`);
    jest.setSystemTime(new Date("2026-12-08T10:11:00Z"));
    expect(waitingLink()).toBeNull();
  });
});

describe("a page handed to the browser", () => {
  it("takes a path of the site and nothing that names another place", () => {
    expect(isSitePath(`/class/${TOKEN}?paid=1`)).toBe(true);
    expect(isSitePath("/")).toBe(true);
    for (const bad of [
      "",
      undefined,
      null,
      "class/x",
      "//evil.example/x",
      "/\\evil.example",
      "@evil.example",
      "https://evil.example",
    ]) {
      expect(isSitePath(bad)).toBe(false);
    }
  });

  it("opens Safari on an iPhone, which never hands an app its own address back", async () => {
    jest.replaceProperty(Platform, "OS", "ios");
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await expect(openInBrowser(`/class/${TOKEN}`)).resolves.toBe(true);
    expect(open).toHaveBeenCalledWith(`https://kampus.center/class/${TOKEN}`);
    expect(browser.openBrowserAsync).not.toHaveBeenCalled();
  });

  it("opens the browser's sheet over the app on Android, where a plain open would come back", async () => {
    jest.replaceProperty(Platform, "OS", "android");
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await expect(openInBrowser(`/class/${TOKEN}`)).resolves.toBe(true);
    expect(browser.openBrowserAsync).toHaveBeenCalledWith(
      `https://kampus.center/class/${TOKEN}`,
      expect.anything(),
    );
    expect(open).not.toHaveBeenCalled();
  });

  it("does not hand the same page over again when it comes straight back", async () => {
    jest.useFakeTimers({ now: new Date("2026-12-08T10:00:00Z") });
    jest.replaceProperty(Platform, "OS", "android");
    await expect(openInBrowser(`/class/${TOKEN}`)).resolves.toBe(true);
    jest.setSystemTime(new Date("2026-12-08T10:00:03Z"));
    await expect(openInBrowser(`/class/${TOKEN}`)).resolves.toBe(false);
    expect(browser.openBrowserAsync).toHaveBeenCalledTimes(1);
    // Another page, or the same one later, is a person again.
    await expect(openInBrowser("/class/trial/abc")).resolves.toBe(true);
    jest.setSystemTime(new Date("2026-12-08T10:01:00Z"));
    await expect(openInBrowser("/class/trial/abc")).resolves.toBe(true);
    expect(browser.openBrowserAsync).toHaveBeenCalledTimes(3);
  });
});

describe("what the build claims", () => {
  const config = (address?: string) => {
    const before = process.env.EXPO_PUBLIC_API_URL;
    if (address === undefined) delete process.env.EXPO_PUBLIC_API_URL;
    else process.env.EXPO_PUBLIC_API_URL = address;
    let made: ReturnType<typeof appConfig> | undefined;
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const fresh = require("../../../../app.config") as { default: typeof appConfig };
      made = fresh.default({ config: {} } as Parameters<typeof appConfig>[0]);
    });
    if (before === undefined) delete process.env.EXPO_PUBLIC_API_URL;
    else process.env.EXPO_PUBLIC_API_URL = before;
    return made!;
  };

  it("asks Apple and Google for exactly the addresses the site publishes", () => {
    const made = config();
    expect(made.ios?.associatedDomains).toEqual(["applinks:kampus.center"]);
    const filters = made.android?.intentFilters ?? [];
    expect(filters).toHaveLength(1);
    expect(filters[0]).toMatchObject({
      action: "VIEW",
      autoVerify: true,
      category: ["BROWSABLE", "DEFAULT"],
    });
    const data = (filters[0]!.data ?? []) as Array<Record<string, string>>;
    expect(data.every((one) => one.scheme === "https" && one.host === "kampus.center")).toBe(true);
    expect(data.map((one) => one.pathPattern).sort()).toEqual([...androidLinkPatterns()].sort());
  });

  it("claims nothing in a test build against a computer on the desk", () => {
    const made = config("http://10.0.2.2:3000");
    expect(made.ios?.associatedDomains).toBeUndefined();
    expect(made.android?.intentFilters).toBeUndefined();
  });
});
