import { act, fireEvent, screen } from "@testing-library/react-native";
import { Linking, Platform } from "react-native";

import { fakeEngine, peer, renderRoom, stream, type Stream } from "@/features/room/test-support";

import type { SoundWord } from "../../../../modules/kampus-call";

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

// What took the lesson's sound is the phone's to say; the test says it here.
const mockSound: { say: ((word: SoundWord) => void) | null } = { say: null };
jest.mock("@/features/room/platform", () => ({
  ...jest.requireActual("@/features/room/platform"),
  callSound: {
    hear: (listener: (word: SoundWord) => void) => {
      mockSound.say = listener;
      return () => {
        mockSound.say = null;
      };
    },
  },
}));

/*
 * A microphone or camera the device keeps from Kampus, and a sound the device
 * took away while the person was in another app (A-279), over a stand-in for
 * the call engine.
 */

/** This person's own stream without a microphone: what a refused permission leaves. */
function silent(): Stream {
  return { ...stream("me"), getAudioTracks: () => [] } as unknown as Stream;
}

describe("a microphone or camera the device does not let Kampus use", () => {
  it("explains itself when the microphone button is pressed, and opens the settings", async () => {
    const open = jest.spyOn(Linking, "openSettings").mockResolvedValue();
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    engine.localStream = silent();
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    expect(screen.queryByTestId("device-blocked")).toBeNull();

    await fireEvent.press(screen.getByTestId("toggle-mic"));
    expect(engine.setAudio).not.toHaveBeenCalled();
    expect(screen.getByTestId("device-blocked")).toBeTruthy();
    expect(screen.getByText(/not allowed to use the microphone/)).toBeTruthy();
    expect(screen.getByText(/the iPhone's Settings, then Apps, then Kampus/)).toBeTruthy();

    await fireEvent.press(screen.getByTestId("device-blocked-action"));
    expect(open).toHaveBeenCalledTimes(1);
    open.mockRestore();
  });

  it("names the iPad on an iPad", async () => {
    const pad = jest.spyOn(Platform as unknown as { isPad: boolean }, "isPad", "get");
    pad.mockReturnValue(true);
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    engine.localStream = silent();
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await fireEvent.press(screen.getByTestId("toggle-mic"));
    expect(screen.getByText(/the iPad's Settings, then Apps, then Kampus/)).toBeTruthy();
    pad.mockRestore();
  });

  it("says the same for a camera", async () => {
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    engine.localStream = stream("me", false);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await fireEvent.press(screen.getByTestId("toggle-camera"));
    expect(engine.setVideo).not.toHaveBeenCalled();
    expect(screen.getByText(/not allowed to use the camera/)).toBeTruthy();
  });

  it("leaves a working microphone to the engine", async () => {
    const engine = fakeEngine("STUDENT", [peer("t", "Demo Teacher", { role: "HOST" })]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await fireEvent.press(screen.getByTestId("toggle-mic"));
    expect(engine.setAudio).toHaveBeenCalledWith(false);
    expect(screen.queryByTestId("device-blocked")).toBeNull();
  });
});

describe("a lesson's sound that the device took while the person was away", () => {
  it("waits for the person as a notice with the words for support", async () => {
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");

    await act(async () => mockSound.say?.({ state: "stopped", reason: 0, seconds: 0 }));
    expect(screen.queryByTestId("sound-cut")).toBeNull();

    await act(async () => mockSound.say?.({ state: "back", reason: 0, seconds: 42 }));
    expect(screen.getByTestId("sound-cut")).toBeTruthy();
    expect(screen.getByText(/the others could not hear you/)).toBeTruthy();
    expect(screen.getByText(/sound 0\/42s/)).toBeTruthy();
  });

  it("says nothing about a blip", async () => {
    const engine = fakeEngine("HOST", [peer("a", "Aziza Karimova")]);
    await renderRoom(engine);
    await screen.findByTestId("call-room");
    await act(async () => mockSound.say?.({ state: "back", reason: 0, seconds: 1 }));
    expect(screen.queryByTestId("sound-cut")).toBeNull();
  });
});
