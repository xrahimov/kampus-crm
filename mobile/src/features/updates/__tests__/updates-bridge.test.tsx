import { render } from "@testing-library/react-native";
import * as Updates from "expo-updates";
import { AppState, type AppStateStatus } from "react-native";

import * as faults from "@/lib/faults";

import appConfig from "../../../../app.config";
import {
  APPLY_AFTER_MS,
  CHECK_AFTER_MS,
  onReturn,
  runningUpdate,
  UpdatesBridge,
  versionLabel,
} from "../updates-bridge";

jest.mock("@react-native-async-storage/async-storage", () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
jest.mock("expo-application", () => ({
  nativeApplicationVersion: "1.0.0",
  nativeBuildVersion: "8",
}));
const mockUpdates = {
  isEnabled: true,
  isEmbeddedLaunch: false,
  updateId: "1a2b3c4d-0000-4000-8000-000000000000" as string | null,
  pending: false,
};
jest.mock("expo-updates", () => ({
  get isEnabled() {
    return mockUpdates.isEnabled;
  },
  get isEmbeddedLaunch() {
    return mockUpdates.isEmbeddedLaunch;
  },
  get updateId() {
    return mockUpdates.updateId;
  },
  useUpdates: () => ({ isUpdatePending: mockUpdates.pending }),
  reloadAsync: jest.fn(() => Promise.resolve()),
  checkForUpdateAsync: jest.fn(() => Promise.resolve({ isAvailable: false })),
  fetchUpdateAsync: jest.fn(() => Promise.resolve({ isNew: true })),
}));
let mockSegments: string[] = ["staff", "(tabs)", "today"];
jest.mock("expo-router", () => ({ useSegments: () => mockSegments }));

/*
 * Updates without a store build (A-283), the app's part: which code runs, and
 * what happens when a person returns to an app that was never closed.
 */

const updates = jest.mocked(Updates);
let listener: ((state: AppStateStatus) => void) | undefined;

beforeEach(() => {
  jest.useFakeTimers({ now: new Date("2026-12-08T10:00:00Z") });
  jest.clearAllMocks();
  Object.assign(mockUpdates, {
    isEnabled: true,
    isEmbeddedLaunch: false,
    updateId: "1a2b3c4d-0000-4000-8000-000000000000",
    pending: false,
  });
  mockSegments = ["staff", "(tabs)", "today"];
  listener = undefined;
  jest.spyOn(AppState, "addEventListener").mockImplementation((_type, handler) => {
    listener = handler as typeof listener;
    return { remove: jest.fn() } as never;
  });
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

/** The person leaves the app for a while and comes back. */
async function away(ms: number) {
  listener?.("background");
  jest.setSystemTime(Date.now() + ms);
  listener?.("active");
  await Promise.resolve();
  await Promise.resolve();
}

describe("which code runs", () => {
  it("names the update, and nothing for the code the store build came with", () => {
    expect(runningUpdate()).toBe("1a2b3c4d-0000-4000-8000-000000000000");
    expect(versionLabel()).toBe("1.0.0+1a2b3c4d");
    mockUpdates.isEmbeddedLaunch = true;
    expect(runningUpdate()).toBeNull();
    expect(versionLabel()).toBe("1.0.0");
    Object.assign(mockUpdates, { isEnabled: false, isEmbeddedLaunch: false });
    expect(runningUpdate()).toBeNull();
  });

  it("tells the fault reporter", async () => {
    const note = jest.spyOn(faults, "noteUpdate");
    await render(<UpdatesBridge />);
    expect(note).toHaveBeenCalledWith("1a2b3c4d-0000-4000-8000-000000000000");
  });
});

describe("coming back to the app", () => {
  it("decides by what is downloaded, how long the person was away and whether a lesson is on", () => {
    const base = { enabled: true, pending: false, awayMs: 0, inLesson: false };
    expect(onReturn(base)).toBe("nothing");
    expect(onReturn({ ...base, awayMs: CHECK_AFTER_MS })).toBe("check");
    expect(onReturn({ ...base, awayMs: CHECK_AFTER_MS - 1 })).toBe("nothing");
    expect(onReturn({ ...base, pending: true, awayMs: APPLY_AFTER_MS })).toBe("apply");
    expect(onReturn({ ...base, pending: true, awayMs: APPLY_AFTER_MS - 1 })).toBe("nothing");
    // Never in the middle of a lesson, however long the screen was away.
    expect(onReturn({ ...base, pending: true, awayMs: CHECK_AFTER_MS * 5, inLesson: true })).toBe(
      "nothing",
    );
    expect(onReturn({ ...base, enabled: false, pending: true, awayMs: CHECK_AFTER_MS })).toBe(
      "nothing",
    );
  });

  it("asks the server again after an hour away and downloads what it finds", async () => {
    updates.checkForUpdateAsync.mockResolvedValueOnce({ isAvailable: true } as never);
    await render(<UpdatesBridge />);
    await away(5 * 60_000);
    expect(updates.checkForUpdateAsync).not.toHaveBeenCalled();
    await away(CHECK_AFTER_MS);
    expect(updates.checkForUpdateAsync).toHaveBeenCalledTimes(1);
    expect(updates.fetchUpdateAsync).toHaveBeenCalledTimes(1);
    expect(updates.reloadAsync).not.toHaveBeenCalled();
  });

  it("downloads nothing when the server has nothing new, and survives no network", async () => {
    await render(<UpdatesBridge />);
    await away(CHECK_AFTER_MS);
    expect(updates.fetchUpdateAsync).not.toHaveBeenCalled();
    updates.checkForUpdateAsync.mockRejectedValueOnce(new Error("offline"));
    await away(CHECK_AFTER_MS);
    expect(updates.checkForUpdateAsync).toHaveBeenCalledTimes(2);
  });

  it("switches to downloaded code after a pause of ten minutes", async () => {
    mockUpdates.pending = true;
    await render(<UpdatesBridge />);
    await away(2 * 60_000);
    expect(updates.reloadAsync).not.toHaveBeenCalled();
    await away(APPLY_AFTER_MS);
    expect(updates.reloadAsync).toHaveBeenCalledTimes(1);
    expect(updates.checkForUpdateAsync).not.toHaveBeenCalled();
  });

  it("never switches during a lesson", async () => {
    mockUpdates.pending = true;
    mockSegments = ["staff", "room", "[id]"];
    await render(<UpdatesBridge />);
    await away(CHECK_AFTER_MS);
    expect(updates.reloadAsync).not.toHaveBeenCalled();
  });

  it("does nothing at all in a build that takes no updates", async () => {
    mockUpdates.isEnabled = false;
    await render(<UpdatesBridge />);
    expect(listener).toBeUndefined();
  });
});

describe("what the build asks, and whom", () => {
  const config = (env: { api?: string; updates?: string }) => {
    const before = {
      api: process.env.EXPO_PUBLIC_API_URL,
      updates: process.env.KAMPUS_UPDATES_URL,
    };
    const set = (name: string, value: string | undefined) => {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    };
    set("EXPO_PUBLIC_API_URL", env.api);
    set("KAMPUS_UPDATES_URL", env.updates);
    let made: ReturnType<typeof appConfig> | undefined;
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const fresh = require("../../../../app.config") as { default: typeof appConfig };
      made = fresh.default({ config: {} } as Parameters<typeof appConfig>[0]);
    });
    set("EXPO_PUBLIC_API_URL", before.api);
    set("KAMPUS_UPDATES_URL", before.updates);
    return made!;
  };

  it("the store's app asks Kampus's own server, at each start, without making anyone wait", () => {
    const made = config({});
    expect(made.updates).toEqual({
      enabled: true,
      url: "https://kampus.center/api/v1/app-updates/manifest",
      checkAutomatically: "ON_LOAD",
      fallbackToCacheTimeout: 0,
    });
    // An update fits a build by its native code, not by a number somebody has to remember to raise.
    expect(made.runtimeVersion).toEqual({ policy: "fingerprint" });
  });

  it("a build for a computer on the desk asks nobody, unless it is told whom", () => {
    const desk = config({ api: "http://10.0.2.2:3000" });
    expect(desk.updates).toMatchObject({ enabled: false });
    expect(desk.updates).not.toHaveProperty("url");

    const trial = config({
      api: "http://192.168.1.20:3000",
      updates: "http://192.168.1.20:3000/api/v1/app-updates/manifest",
    });
    expect(trial.updates).toMatchObject({
      enabled: true,
      url: "http://192.168.1.20:3000/api/v1/app-updates/manifest",
    });
  });
});
