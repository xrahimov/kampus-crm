import { act, screen } from "@testing-library/react-native";

import { floatingLesson } from "@/features/room/platform";
import { fakeEngine, peer, renderRoom, type Stream } from "@/features/room/test-support";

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
const mockWindow = { on: false };
jest.mock("@/features/room/platform", () => ({
  ...jest.requireActual("@/features/room/platform"),
  floatingLesson: { allow: jest.fn() },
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

beforeEach(() => {
  mockWindow.on = false;
  allow.mockClear();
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
});
