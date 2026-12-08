import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppState, type AppStateStatus } from "react-native";

import { ApiError, NetworkError, setApiToken } from "../api";
import {
  keptFaults,
  noteFault,
  noteScreen,
  noteUpdate,
  resetFaults,
  sendFaults,
  startFaultReports,
} from "../faults";

jest.mock("@react-native-async-storage/async-storage", () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
jest.mock("expo-localization", () => ({ getLocales: () => [{ languageTag: "uz-UZ" }] }));
jest.mock("expo-application", () => ({
  nativeApplicationVersion: "1.0.0",
  nativeBuildVersion: "8",
}));
jest.mock("expo-device", () => ({
  osVersion: "19.1",
  modelName: "iPad (10th generation)",
  modelId: "iPad13,18",
  deviceType: 2,
  DeviceType: { TABLET: 2 },
}));

/*
 * The app's own fault reports (A-282): kept on the phone first, sent to
 * Kampus after, and never anything a person typed or a key.
 */

type Call = [url: string, init?: RequestInit];
const fetchMock = jest.fn<Promise<Response>, Call>();
const realFetch = globalThis.fetch;
const answer = (status: number) => ({ ok: status >= 200 && status < 300, status }) as Response;
const sent = (call = 0) =>
  JSON.parse(String(fetchMock.mock.calls[call]?.[1]?.body)) as {
    app: Record<string, string | null>;
    faults: Array<Record<string, unknown>>;
  };
const stored = async () =>
  JSON.parse((await AsyncStorage.getItem("kampus.faults")) ?? "null") as {
    running: { at: string; screen: string | null } | null;
    queue: Array<Record<string, unknown>>;
  } | null;

type Hooks = {
  ErrorUtils?: { getGlobalHandler: () => unknown; setGlobalHandler: (handler: unknown) => void };
};
const hooks = globalThis as unknown as Hooks;
const realErrorUtils = hooks.ErrorUtils;

const realState = Object.getOwnPropertyDescriptor(AppState, "currentState");
/** The app is open in front of the person when the reporter starts. */
function inFront(): void {
  Object.defineProperty(AppState, "currentState", { value: "active", configurable: true });
}

beforeEach(async () => {
  jest.useFakeTimers({ now: new Date("2026-12-08T10:00:00Z") });
  resetFaults();
  await AsyncStorage.clear();
  fetchMock.mockReset();
  fetchMock.mockResolvedValue(answer(200));
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  setApiToken(null);
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  globalThis.fetch = realFetch;
  hooks.ErrorUtils = realErrorUtils;
  if (realState) Object.defineProperty(AppState, "currentState", realState);
});

describe("a fault", () => {
  it("is kept on the phone at once and sent a moment later, with the screen and the device", async () => {
    noteScreen("/student/class/[token]");
    noteUpdate("upd_42");
    setApiToken("session-token");
    noteFault("error", new TypeError("Cannot read property 'name' of undefined"));
    expect((await stored())?.queue).toHaveLength(1);
    expect(fetchMock).not.toHaveBeenCalled();

    await jest.advanceTimersByTimeAsync(3000);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]![0]).toBe("https://kampus.center/api/v1/public/app-faults");
    const headers = fetchMock.mock.calls[0]![1]!.headers as Record<string, string>;
    expect(headers.Authorization).toBe("Bearer session-token");
    const body = sent();
    expect(body.app).toEqual({
      platform: "ios",
      version: "1.0.0",
      build: "8",
      update: "upd_42",
      osVersion: "19.1",
      device: "iPad (10th generation)",
      locale: "uz-UZ",
    });
    expect(body.faults).toHaveLength(1);
    expect(body.faults[0]).toMatchObject({
      kind: "error",
      message: "TypeError: Cannot read property 'name' of undefined",
      screen: "/student/class/[token]",
      at: "2026-12-08T10:00:00.000Z",
      count: 1,
    });
    expect(String(body.faults[0]!.stack)).toContain("faults.test");
    // Taken by the server: nothing waits any more.
    expect(keptFaults().queue).toHaveLength(0);
    expect((await stored())?.queue).toHaveLength(0);
  });

  it("cuts keys, tokens and phone numbers out before anything leaves the phone", async () => {
    noteFault(
      "error",
      new Error(
        "GET https://kampus.center/class/Abcdefgh_ijklmnop-1234/homework failed, token=s3cr3t-value Bearer abc.def.ghi for +998 90 123 45 67",
      ),
    );
    await jest.advanceTimersByTimeAsync(3000);
    const message = String(sent().faults[0]!.message);
    expect(message).toContain("/class/…/homework");
    expect(message).toContain("token=…");
    expect(message).toContain("Bearer …");
    for (const secret of ["Abcdefgh_ijklmnop-1234", "s3cr3t-value", "abc.def.ghi", "123 45 67"]) {
      expect(message).not.toContain(secret);
    }
  });

  it("counts the same fault instead of repeating it", async () => {
    // The same place in the code and the same words but for a number: one fault.
    const boom = (row: number) => new Error(`Row ${row} has no height`);
    noteFault("error", boom(7));
    noteFault("error", boom(7));
    noteFault("error", boom(12));
    noteFault("error", new Error("Something else"));
    await jest.advanceTimersByTimeAsync(3000);
    const faults = sent().faults;
    expect(faults.map((one) => [one.message, one.count])).toEqual([
      ["Row 7 has no height", 3],
      ["Something else", 1],
    ]);
  });

  it("holds at most twenty, and gives a place to what a person noticed", () => {
    for (let i = 0; i < 25; i += 1) noteFault("error", new Error(`fault ${"x".repeat(i + 1)}`));
    expect(keptFaults().queue).toHaveLength(20);
    noteFault("render", new Error("The gradebook could not be drawn"));
    expect(keptFaults().queue).toHaveLength(20);
    expect(keptFaults().queue.some((one) => one.kind === "render")).toBe(true);
  });

  it("says nothing about a request that failed or was given up: that is the network's news", async () => {
    noteFault("promise", new NetworkError());
    noteFault("promise", new ApiError(404, { code: "NOT_FOUND", message: "errors.notFound" }));
    const aborted = new Error("Aborted");
    aborted.name = "AbortError";
    noteFault("error", aborted);
    await jest.advanceTimersByTimeAsync(3000);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(keptFaults().queue).toHaveLength(0);
  });

  it("takes anything that was thrown, not only errors", async () => {
    noteFault("promise", "just a string");
    noteFault("promise", { reason: 7 });
    noteFault("promise", undefined);
    await jest.advanceTimersByTimeAsync(3000);
    expect(sent().faults.map((one) => one.message)).toEqual([
      "just a string",
      '{"reason":7}',
      "undefined",
    ]);
  });
});

describe("sending", () => {
  it("keeps the reports when the server cannot be reached, and sends them the next time", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("Network request failed"));
    noteFault("error", new Error("First"));
    await jest.advanceTimersByTimeAsync(3000);
    expect(keptFaults().queue).toHaveLength(1);
    await sendFaults();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(keptFaults().queue).toHaveLength(0);
  });

  it.each([[429], [500], [503]])(
    "keeps them when the server is busy or broken (%i)",
    async (status) => {
      fetchMock.mockResolvedValue(answer(status));
      noteFault("error", new Error("First"));
      await jest.advanceTimersByTimeAsync(3000);
      expect(keptFaults().queue).toHaveLength(1);
    },
  );

  it("drops a report the server refuses for what it says, so it is not sent for ever", async () => {
    fetchMock.mockResolvedValue(answer(422));
    noteFault("error", new Error("First"));
    await jest.advanceTimersByTimeAsync(3000);
    expect(keptFaults().queue).toHaveLength(0);
  });

  it("asks for nothing when nothing waits", async () => {
    await sendFaults();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("from the app's first moment", () => {
  it("hears an error nobody caught and still lets the app do what it did before", async () => {
    const before = jest.fn();
    let installed: ((error: unknown, isFatal?: boolean) => void) | undefined;
    hooks.ErrorUtils = {
      getGlobalHandler: () => before,
      setGlobalHandler: (handler) => {
        installed = handler as typeof installed;
      },
    };
    await startFaultReports({ watchRuns: false });
    const error = new Error("Nobody caught this");
    installed?.(error, false);
    expect(before).toHaveBeenCalledWith(error, false);
    expect(keptFaults().queue[0]).toMatchObject({ kind: "error", message: "Nobody caught this" });
  });

  it("sends an error that is closing the app at once and does not call the ending a second fault", async () => {
    let installed: ((error: unknown, isFatal?: boolean) => void) | undefined;
    hooks.ErrorUtils = {
      getGlobalHandler: () => undefined,
      setGlobalHandler: (handler) => {
        installed = handler as typeof installed;
      },
    };
    inFront();
    jest.spyOn(AppState, "addEventListener").mockReturnValue({ remove: jest.fn() } as never);
    await startFaultReports({ watchRuns: true });
    expect((await stored())?.running).not.toBeNull();
    installed?.(new Error("The end"), true);
    expect((await stored())?.running).toBeNull();
    expect((await stored())?.queue[0]).toMatchObject({ kind: "fatal", message: "The end" });
    await jest.advanceTimersByTimeAsync(0);
    expect(sent().faults[0]).toMatchObject({ kind: "fatal" });
  });

  it("sends what the last run could not, a moment after the start", async () => {
    await AsyncStorage.setItem(
      "kampus.faults",
      JSON.stringify({
        running: null,
        queue: [{ kind: "fatal", message: "From yesterday", at: "2026-12-07T18:00:00.000Z" }],
      }),
    );
    await startFaultReports({ watchRuns: false });
    await jest.advanceTimersByTimeAsync(3000);
    expect(sent().faults).toEqual([
      { kind: "fatal", message: "From yesterday", at: "2026-12-07T18:00:00.000Z" },
    ]);
  });

  it("reports a last run that ended while the app was open, with the screen it ended on", async () => {
    await AsyncStorage.setItem(
      "kampus.faults",
      JSON.stringify({
        running: { at: "2026-12-07T18:00:00.000Z", screen: "/staff/room/[id]" },
        queue: [],
      }),
    );
    inFront();
    jest.spyOn(AppState, "addEventListener").mockReturnValue({ remove: jest.fn() } as never);
    await startFaultReports({ watchRuns: true });
    await jest.advanceTimersByTimeAsync(3000);
    expect(sent().faults).toEqual([
      expect.objectContaining({
        kind: "closed",
        screen: "/staff/room/[id]",
        at: "2026-12-07T18:00:00.000Z",
      }),
    ]);
  });

  it("marks the run while the app is in front and clears the mark when it goes behind another app", async () => {
    let listener: ((state: AppStateStatus) => void) | undefined;
    inFront();
    jest.spyOn(AppState, "addEventListener").mockImplementation((_type, handler) => {
      listener = handler as typeof listener;
      return { remove: jest.fn() } as never;
    });
    noteScreen("/staff/(tabs)/today");
    await startFaultReports({ watchRuns: true });
    expect((await stored())?.running).toEqual({
      at: "2026-12-08T10:00:00.000Z",
      screen: "/staff/(tabs)/today",
    });
    // The mark follows the person through the app.
    noteScreen("/staff/room/[id]");
    await jest.advanceTimersByTimeAsync(2000);
    expect((await stored())?.running?.screen).toBe("/staff/room/[id]");

    listener?.("background");
    expect((await stored())?.running).toBeNull();
    listener?.("active");
    expect((await stored())?.running).not.toBeNull();
  });

  it("does not watch runs where a reload would look like an app that closed by itself", async () => {
    await AsyncStorage.setItem(
      "kampus.faults",
      JSON.stringify({ running: { at: "2026-12-07T18:00:00.000Z", screen: null }, queue: [] }),
    );
    const listen = jest.spyOn(AppState, "addEventListener");
    listen.mockClear();
    await startFaultReports({ watchRuns: false });
    await jest.advanceTimersByTimeAsync(3000);
    expect(listen).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("starts with nothing when the phone kept something unreadable", async () => {
    await AsyncStorage.setItem("kampus.faults", "{not json");
    await startFaultReports({ watchRuns: false });
    expect(keptFaults()).toEqual({ running: null, queue: [] });
  });
});
