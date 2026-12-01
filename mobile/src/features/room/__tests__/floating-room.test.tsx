import { act, fireEvent, screen } from "@testing-library/react-native";
import { Linking, Platform } from "react-native";

import { floatingLesson } from "@/features/room/platform";
import { fakeEngine, peer, renderRoom, stream, type Stream } from "@/features/room/test-support";

import type { WindowReport } from "../../../../modules/kampus-call";

jest.mock("@react-native-async-storage/async-storage", () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
jest.mock("expo-localization", () => ({ getLocales: () => [{ languageCode: "en" }] }));
// The phone's own WebRTC and loudspeaker are native code; a test draws a plain view instead.
jest.mock("react-native-webrtc", () => ({ registerGlobals: jest.fn(), RTCView: "RTCView" }));
jest.mock("react-native-incall-manager", () => ({
  start: jest.fn(),
  stop: jest.fn(),
  setKeepScreenOn: jest.fn(),
}));

// Whether the app is the small window is Android's to say; the test says it here.
// What an iPhone did with its own window is the phone's to say too (`mockWindow.say`).
const mockWindow: { on: boolean; say: ((report: WindowReport) => void) | null } = {
  on: false,
  say: null,
};
jest.mock("@/features/room/platform", () => ({
  ...jest.requireActual("@/features/room/platform"),
  floatingLesson: {
    allow: jest.fn(),
    watch: jest.fn(),
    hear: (listener: (report: WindowReport) => void) => {
      mockWindow.say = listener;
      return () => {
        mockWindow.say = null;
      };
    },
  },
  useFloatingLesson: () => mockWindow.on,
}));

/*
 * The lesson over other apps (A-275), over a stand-in for the call engine:
 * when the room lets the phone open the small window, what the room draws
 * while the app is that window, and whose picture an iPhone floats.
 */

interface Drawn {
  type: string;
  props: Record<string, unknown>;
  children: Array<Drawn | string> | null;
}

/** Every video view the room drew, with what it was told. */
function videoViews(): Drawn[] {
  const found: Drawn[] = [];
  const walk = (node: Drawn | string | null) => {
    if (!node || typeof node === "string") return;
    if (node.type === "RTCView") found.push(node);
    for (const child of node.children ?? []) walk(child);
  };
  const tree = screen.toJSON() as Drawn | Drawn[] | null;
  for (const node of Array.isArray(tree) ? tree : [tree]) walk(node);
  return found;
}

const allow = floatingLesson.allow as jest.Mock;
const watch = floatingLesson.watch as jest.Mock;

/** The phone was ready and showed no window: what a switched-off setting looks like. */
const MISSED: WindowReport = {
  started: false,
  found: true,
  supported: true,
  possible: true,
  reason: "",
};

beforeEach(() => {
  mockWindow.on = false;
  allow.mockClear();
  watch.mockClear();
});

describe("the lesson over other apps", () => {
  it("lets the phone open the window during a lesson, and not after it", async () => {
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    expect(allow).toHaveBeenLastCalledWith(true);

    await screen.unmount();
    expect(allow).toHaveBeenLastCalledWith(false);
  });

  it("does not open it while this person shares their own screen", async () => {
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await act(async () => {
      engine.change(() => {
        engine.media = { ...engine.media, screen: true };
      });
    });
    expect(allow).toHaveBeenLastCalledWith(false);

    await act(async () => {
      engine.change(() => {
        engine.media = { ...engine.media, screen: false };
      });
    });
    expect(allow).toHaveBeenLastCalledWith(true);
  });

  it("draws only the teacher while the app is the small window", async () => {
    mockWindow.on = true;
    const engine = fakeEngine("STUDENT", [
      peer("a", "Aziza Karimova"),
      peer("t", "Demo Teacher", { role: "HOST" }),
    ]);
    await renderRoom(engine);
    await screen.findByTestId("call-room-floating");
    expect(screen.queryByTestId("call-room")).toBeNull();
    expect(screen.queryByTestId("room-controls")).toBeNull();
    expect(screen.getByText("Demo Teacher")).toBeTruthy();
    expect(screen.queryByText("Aziza Karimova")).toBeNull();
    expect(videoViews()).toHaveLength(1);
  });

  it("draws this person when nobody else is in the lesson yet", async () => {
    mockWindow.on = true;
    const engine = fakeEngine("HOST", []);
    await renderRoom(engine);
    await screen.findByTestId("call-room-floating");
    expect(videoViews()).toHaveLength(1);
  });

  it("gives an iPhone one picture to float: the teacher's", async () => {
    const engine = fakeEngine("STUDENT", [
      peer("a", "Aziza Karimova"),
      peer("t", "Demo Teacher", { role: "HOST" }),
    ]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    const floats = videoViews().filter((view) => view.props.iosPIP);
    expect(floats).toHaveLength(1);
    expect(floats[0]?.props.iosPIP).toEqual({
      enabled: true,
      startAutomatically: true,
      stopAutomatically: true,
      preferredSize: { width: 640, height: 360 },
    });
    const teacher = engine.remote.find((p) => p.id === "t");
    expect(floats[0]?.props.streamURL).toBe((teacher?.stream as Stream | undefined)?.toURL());
  });

  it("gives an iPhone no picture to float while this person shares their screen", async () => {
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    engine.media = { ...engine.media, screen: true };
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    expect(videoViews().filter((view) => view.props.iosPIP)).toHaveLength(0);
  });

  it("gives the window the shape of the picture once the picture says it", async () => {
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    const says = videoViews().find((v) => v.props.iosPIP)?.props.onDimensionsChange as (event: {
      nativeEvent: { width: number; height: number };
    }) => void;
    await act(async () => says({ nativeEvent: { width: 720, height: 1280 } }));
    const floats = videoViews().filter((v) => v.props.iosPIP);
    expect(floats).toHaveLength(1);
    expect((floats[0]?.props.iosPIP as { preferredSize: unknown }).preferredSize).toEqual({
      width: 720,
      height: 1280,
    });
  });

  it("keeps a place for the window when the teacher's camera is off", async () => {
    const engine = fakeEngine("STUDENT", [
      peer("t", "Demo Teacher", {
        role: "HOST",
        stream: stream("t", false),
        media: { audio: true, video: false, screen: false, hand: false },
      }),
    ]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    const floats = videoViews().filter((view) => view.props.iosPIP);
    expect(floats).toHaveLength(1);
    expect(floats[0]?.props.testID).toBe("floating-anchor");
    expect(floats[0]?.props.streamURL).toBeUndefined();
    expect(watch).toHaveBeenLastCalledWith(true, "Demo Teacher");
  });

  it("floats this person's own picture while nobody else is in the lesson", async () => {
    const engine = fakeEngine("HOST", []);
    await renderRoom(engine);
    // Alone there is no stage: the wall draws its tiles once it knows its size.
    await fireEvent(await screen.findByTestId("tile-wall"), "layout", {
      nativeEvent: { layout: { width: 390, height: 600 } },
    });
    const floats = videoViews().filter((view) => view.props.iosPIP);
    expect(floats).toHaveLength(1);
    expect(floats[0]?.props.streamURL).toBe((engine.localStream as Stream).toURL());
    expect(watch).toHaveBeenLastCalledWith(true, engine.self.displayName);
  });

  it("stops watching the window while this person shares their screen, and after the lesson", async () => {
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    expect(watch).toHaveBeenLastCalledWith(true, "Aziza Karimova");
    await act(async () => {
      engine.change(() => {
        engine.media = { ...engine.media, screen: true };
      });
    });
    expect(watch).toHaveBeenLastCalledWith(false, "Aziza Karimova");
    await screen.unmount();
    expect(watch).toHaveBeenLastCalledWith(false, "");
  });

  it("says so when the phone showed no window, with a way to its settings", async () => {
    const open = jest.spyOn(Linking, "openSettings").mockResolvedValue();
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    expect(screen.queryByTestId("window-missed")).toBeNull();

    await act(async () => mockWindow.say?.(MISSED));
    expect(screen.getByTestId("window-missed")).toBeTruthy();
    expect(screen.getByText(/Start PiP Automatically/)).toBeTruthy();
    await fireEvent.press(screen.getByTestId("window-missed-action"));
    expect(open).toHaveBeenCalledTimes(1);

    expect(screen.getByText(/then General, then Picture in Picture/)).toBeTruthy();

    // The next time the window opens, the notice has nothing left to say.
    await act(async () => mockWindow.say?.({ ...MISSED, started: true }));
    expect(screen.queryByTestId("window-missed")).toBeNull();
    open.mockRestore();
  });

  it("names an iPad's own way to the switch", async () => {
    const pad = jest.spyOn(Platform as unknown as { isPad: boolean }, "isPad", "get");
    pad.mockReturnValue(true);
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await act(async () => mockWindow.say?.(MISSED));
    expect(screen.getByText(/Multitasking & Gestures/)).toBeTruthy();
    pad.mockRestore();
  });

  it("passes on the phone's own reason when the fault is not the person's switch", async () => {
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await act(async () => mockWindow.say?.({ ...MISSED, possible: false }));
    expect(screen.getByText(/not-possible/)).toBeTruthy();
    expect(screen.queryByTestId("window-missed-action")).toBeNull();
  });
});
