import InCallManager from "react-native-incall-manager";
import { Platform } from "react-native";

import { callAudio, callSound, prepareCalls } from "@/features/room/platform";

import { lessonSound } from "../../../../modules/kampus-call";

/*
 * The lesson's sound beside other apps' sound on an iPhone or iPad (A-279):
 * when the room asks native code to keep it mixed, and that Android and an
 * older build are left alone.
 */

const mockSteps: string[] = [];
jest.mock("react-native-webrtc", () => ({
  registerGlobals: jest.fn(),
  RTCView: "RTCView",
  mediaDevices: {},
}));
jest.mock("react-native-incall-manager", () => ({
  start: jest.fn(() => void mockSteps.push("loudspeaker")),
  stop: jest.fn(() => void mockSteps.push("loudspeaker-off")),
  setKeepScreenOn: jest.fn(),
}));
jest.mock("../../../../modules/kampus-call", () => ({
  broadcast: { available: false, show: jest.fn(), listen: jest.fn() },
  callService: { start: jest.fn(), stop: jest.fn() },
  lessonWindow: {
    keepCamera: jest.fn(),
    allow: jest.fn(),
    watch: jest.fn(),
    hear: jest.fn(),
    listen: jest.fn(),
    active: jest.fn(),
    shrinks: false,
  },
  lessonSound: {
    mix: jest.fn(() => true),
    keep: jest.fn((on: boolean) => void mockSteps.push(on ? "mixed" : "mixed-off")),
    hear: jest.fn(() => () => undefined),
  },
}));

const WORDS = { title: "Lesson", text: "Kampus", channel: "Lessons" };
const start = InCallManager.start as jest.Mock;

beforeEach(() => {
  mockSteps.length = 0;
  Platform.OS = "ios";
  (lessonSound.keep as jest.Mock).mockClear();
  (lessonSound.hear as jest.Mock).mockClear();
  start.mockClear();
});

describe("the lesson's sound beside other apps' sound", () => {
  it("is set up mixed before the first lesson on an iPhone, once", () => {
    prepareCalls();
    prepareCalls();
    expect(lessonSound.mix).toHaveBeenCalledTimes(1);
  });

  it("is made mixed after the loudspeaker is chosen, which would undo it, and let go on leaving", () => {
    callAudio.start(WORDS);
    expect(mockSteps).toEqual(["loudspeaker", "mixed"]);
    callAudio.stop();
    expect(mockSteps).toEqual(["loudspeaker", "mixed", "mixed-off", "loudspeaker-off"]);
  });

  it("is still asked for when the loudspeaker could not be chosen", () => {
    start.mockImplementationOnce(() => {
      throw new Error("no audio routing");
    });
    callAudio.start(WORDS);
    expect(lessonSound.keep).toHaveBeenCalledWith(true);
  });

  it("is Android's own business on Android", () => {
    Platform.OS = "android";
    callAudio.start(WORDS);
    callAudio.stop();
    expect(lessonSound.keep).not.toHaveBeenCalled();
    callSound.hear(() => undefined);
    expect(lessonSound.hear).not.toHaveBeenCalled();
  });

  it("passes on what the phone says about the sound", () => {
    const listener = jest.fn();
    callSound.hear(listener);
    expect(lessonSound.hear).toHaveBeenCalledWith(listener);
  });
});
