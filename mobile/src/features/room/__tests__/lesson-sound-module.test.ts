/*
 * The app's side of keeping a lesson's sound mixed with other apps' (A-279):
 * a build without the native part (Android, a browser, an older iPhone build)
 * must answer "no" quietly instead of failing a lesson.
 */

import type { SoundWord } from "../../../../modules/kampus-call";

const mockNative = { module: null as object | null };
jest.mock("expo", () => ({ requireOptionalNativeModule: () => mockNative.module }));

type LessonSound = typeof import("../../../../modules/kampus-call").lessonSound;

function load(native: object | null): LessonSound {
  mockNative.module = native;
  let sound: LessonSound | null = null;
  jest.isolateModules(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    sound = (require("../../../../modules/kampus-call") as { lessonSound: LessonSound })
      .lessonSound;
  });
  if (!sound) throw new Error("no module");
  return sound;
}

describe("the lesson's sound, asked of native code", () => {
  it("answers no where there is no native part", () => {
    const sound = load(null);
    expect(sound.mix()).toBe(false);
    expect(() => sound.keep(true)).not.toThrow();
    expect(sound.hear(() => undefined)).toBeInstanceOf(Function);
  });

  it("answers no in an older build that has the module without these calls", () => {
    const sound = load({ keepCamera: () => true });
    expect(sound.mix()).toBe(false);
    expect(() => sound.keep(true)).not.toThrow();
  });

  it("asks native code, and survives its refusal", async () => {
    const keepSound = jest.fn(() => Promise.reject(new Error("no session")));
    const sound = load({ mixSound: () => true, keepSound });
    expect(sound.mix()).toBe(true);
    sound.keep(true);
    sound.keep(false);
    expect(keepSound.mock.calls).toEqual([[true], [false]]);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  it("hears the phone's words until told to stop", () => {
    const remove = jest.fn();
    let say: ((word: SoundWord) => void) | null = null;
    const sound = load({
      addListener: (event: string, listener: (word: SoundWord) => void) => {
        if (event === "onSound") say = listener;
        return { remove };
      },
    });
    const heard = jest.fn();
    const stop = sound.hear(heard);
    const word: SoundWord = { state: "back", reason: 0, seconds: 12 };
    (say as ((word: SoundWord) => void) | null)?.(word);
    expect(heard).toHaveBeenCalledWith(word);
    stop();
    expect(remove).toHaveBeenCalledTimes(1);
  });
});
