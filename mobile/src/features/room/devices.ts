import type { SoundWord } from "../../../modules/kampus-call";

/*
 * What the lesson tells a person whose microphone or camera cannot be used
 * (A-279). The remedy is in a different place on each kind of device, so the
 * notice names the place for the device in the person's hand.
 */

/** The sentence that says where this device keeps the switch. */
export type AllowHow = "allowIphone" | "allowIpad" | "allowAndroid" | "allowBrowser";

export function allowHow(os: string, tablet: boolean): AllowHow {
  if (os === "ios") return tablet ? "allowIpad" : "allowIphone";
  if (os === "android") return "allowAndroid";
  return "allowBrowser";
}

/** Which of the two is missing, as the notice's own text. */
export type Blocked = "micBlocked" | "cameraBlocked" | "bothBlocked";

export function blocked(hasMicrophone: boolean, hasCamera: boolean): Blocked | null {
  if (hasMicrophone && hasCamera) return null;
  if (!hasMicrophone && !hasCamera) return "bothBlocked";
  return hasMicrophone ? "cameraBlocked" : "micBlocked";
}

/** A sound that was away for less than this was a blip (a notification's ping) and gets no notice. */
export const SOUND_CUT_MIN_SECONDS = 3;

/**
 * Whether the person should be told that the device took the lesson's sound:
 * only once it is back, and only when it was away long enough to matter.
 */
export function soundCut(word: SoundWord): boolean {
  return word.state === "back" && word.seconds >= SOUND_CUT_MIN_SECONDS;
}

/** The few words that tell support what took the sound and for how long. */
export function soundDetail(word: SoundWord): string {
  return `sound ${word.reason}/${word.seconds}s`;
}
