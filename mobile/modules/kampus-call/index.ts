import { requireOptionalNativeModule } from "expo";
import { AppRegistry, Platform } from "react-native";

/*
 * The part of a lesson that only native code can do (A-208). On Android a call
 * that should survive the person opening another app (to show it while sharing
 * the screen, or to answer a message) has to run as a foreground service with
 * a visible notice; without it the phone silences the microphone and soon
 * stops the app. iOS keeps a call alive by itself (the "audio" background
 * mode), and a browser needs nothing, so the service exists on Android only.
 */
interface KampusCallNative {
  /** Android: starts the lesson's service and shows its notice. False when the phone refused. */
  start?(title: string, text: string, channel: string): boolean;
  /** Android: stops the service and removes the notice. */
  stop?(): boolean;
  /** Android: whether leaving the app opens the lesson's small window, and its shape. */
  setFloating?(on: boolean, width: number, height: number): boolean;
  /** Android: true while the app is that small window. */
  isFloating?(): boolean;
  /** iPhone and iPad: keeps the camera on while another app is in front. */
  keepCamera?(): boolean;
  /** iPhone and iPad: watches what the phone does with the lesson's window; `name` is written on it. */
  watchWindow?(on: boolean, name: string): Promise<void>;
  /** iPhone and iPad: has the lesson's sound set up mixed with other apps' sound from the start. */
  mixSound?(): boolean;
  /** iPhone and iPad: keeps the sound mixed while a lesson is open, and reports what took it. */
  keepSound?(on: boolean): Promise<void>;
  addListener?(event: "onFloating", listener: (event: { on: boolean }) => void): { remove(): void };
  addListener?(event: "onWindow", listener: (event: WindowReport) => void): { remove(): void };
  addListener?(event: "onSound", listener: (event: SoundWord) => void): { remove(): void };
}

/**
 * What an iPhone or iPad says about the lesson's sound (A-279): the system
 * took it (a phone call, Siri, an alarm; another app's playing no longer
 * does), or gave it back after so many seconds. `reason` is iOS's own number
 * for why (0 when it gives none).
 */
export interface SoundWord {
  state: "stopped" | "back";
  reason: number;
  seconds: number;
}

/**
 * What an iPhone or iPad did with the lesson's small window two seconds after
 * the person left the app (A-277). Without the window the phone switches the
 * camera off, so "not started" is worth a notice.
 */
export interface WindowReport {
  /** The window is on the screen. */
  started: boolean;
  /** The picture that should float was found in the app. */
  found: boolean;
  /** This device has such windows at all. */
  supported: boolean;
  /** The phone said the window could open, just before the person left. */
  possible: boolean;
  /** The phone's own words when it tried and failed; empty otherwise. */
  reason: string;
}

const native = requireOptionalNativeModule<KampusCallNative>("KampusCall");

/** The name native code starts the lesson's task under (`LessonTask.kt`). */
export const LESSON_TASK = "KampusLesson";

/*
 * On Android every timer of the app stops when the app is not in front, also
 * as the small floating window, and the room's "I am still here" to the server
 * is a timer: the others lost the person after about twenty seconds (A-275).
 * Timers keep running while a "headless task" does. This is that task. It does
 * nothing and never ends by itself: native code starts it with the lesson's
 * service and ends it with `stop`.
 */
if (Platform.OS === "android") {
  AppRegistry.registerHeadlessTask(LESSON_TASK, () => () => new Promise<void>(() => undefined));
}

export const callService = {
  start(words: { title: string; text: string; channel: string }): boolean {
    try {
      return native?.start?.(words.title, words.text, words.channel) ?? false;
    } catch {
      return false;
    }
  },
  stop(): void {
    try {
      native?.stop?.();
    } catch {
      // Nothing was running.
    }
  },
};

/*
 * The lesson as a small window over other apps (A-275). On Android the whole
 * app becomes the window (picture-in-picture): native code is told when that
 * is wanted, and says when it happened so that the room can draw itself small.
 * On an iPhone or iPad the window is the system's own and takes one person's
 * picture straight from the video view; what native code adds there is the
 * camera, which iOS would otherwise switch off behind another app.
 */
export const lessonWindow = {
  /** True where the app itself turns into the window (Android 8 and later). */
  shrinks: typeof native?.setFloating === "function",
  /** Says whether leaving the app should open the window. False where it cannot. */
  allow(on: boolean, shape: { width: number; height: number } = { width: 16, height: 9 }): boolean {
    try {
      return native?.setFloating?.(on, shape.width, shape.height) ?? false;
    } catch {
      return false;
    }
  },
  /** Whether the app is the small window right now. */
  active(): boolean {
    try {
      return native?.isFloating?.() ?? false;
    } catch {
      return false;
    }
  },
  /** Hears the app go into and come out of the window; the answer ends the listening. */
  listen(listener: (on: boolean) => void): () => void {
    try {
      const heard = native?.addListener?.("onFloating", (event) => listener(event.on));
      return () => heard?.remove();
    } catch {
      return () => undefined;
    }
  },
  /** iPhone and iPad: asks for the camera to stay on behind another app. */
  keepCamera(): boolean {
    try {
      return native?.keepCamera?.() ?? false;
    } catch {
      return false;
    }
  },
  /**
   * iPhone and iPad: starts (or ends) watching whether the window opens when
   * the person leaves the app. `name` is what the window shows while the
   * person in it has no picture.
   */
  watch(on: boolean, name = ""): void {
    try {
      native?.watchWindow?.(on, name)?.catch(() => undefined);
    } catch {
      // An older build of the app: the window works as before, without the notice.
    }
  },
  /** Hears each report about the window; the answer ends the listening. */
  hear(listener: (report: WindowReport) => void): () => void {
    try {
      const heard = native?.addListener?.("onWindow", listener);
      return () => heard?.remove();
    } catch {
      return () => undefined;
    }
  },
};

/*
 * The lesson's sound while another app plays its own (A-279). An iPhone or
 * iPad gives the sound, microphone included, to whichever app played last,
 * unless an app says its sound may mix with others'. The lesson says so; what
 * still takes the sound is reported. Android and a browser need none of it.
 */
export const lessonSound = {
  /** Before the first lesson: the WebRTC library sets its sound up mixed. False where it cannot. */
  mix(): boolean {
    try {
      return native?.mixSound?.() ?? false;
    } catch {
      return false;
    }
  },
  /** A lesson began (`on`) or was left. */
  keep(on: boolean): void {
    try {
      native?.keepSound?.(on)?.catch(() => undefined);
    } catch {
      // An older build of the app: the lesson's sound is as it was.
    }
  },
  /** Hears each word about the sound; the answer ends the listening. */
  hear(listener: (word: SoundWord) => void): () => void {
    try {
      const heard = native?.addListener?.("onSound", listener);
      return () => heard?.remove();
    } catch {
      return () => undefined;
    }
  },
};

/*
 * Sharing the screen of an iPhone or iPad (A-223). iOS captures the screen in
 * an extension that ships inside the app; the native side of this module opens
 * the system's sheet that starts it and passes on what the extension says.
 * The module exists on iOS only.
 */
export type BroadcastState = "started" | "stopped";

interface KampusBroadcastNative {
  /** Opens the system's "Screen Broadcast" sheet with Kampus chosen. */
  showPicker(): Promise<boolean>;
  addListener(
    event: "onBroadcast",
    listener: (event: { state: BroadcastState }) => void,
  ): { remove(): void };
}

const broadcastNative = requireOptionalNativeModule<KampusBroadcastNative>("KampusBroadcast");

export const broadcast = {
  /** True in a build that has the extension (an iPhone or iPad). */
  available: broadcastNative != null,
  /** Opens the system's sheet. False when the phone could not show it. */
  async show(): Promise<boolean> {
    try {
      return (await broadcastNative?.showPicker()) ?? false;
    } catch {
      return false;
    }
  },
  /** Hears the extension start and stop; the answer ends the listening. */
  listen(listener: (state: BroadcastState) => void): () => void {
    const heard = broadcastNative?.addListener("onBroadcast", (event) => listener(event.state));
    return () => heard?.remove();
  },
};

/*
 * The note Gemini reads on Android (A-274): the coming lessons and the homework
 * that waits, kept in the app's own settings store so that an app function can
 * answer while JavaScript is asleep. Null removes it (sign-out). iPhones keep
 * the same note through `expo-app-intents`; a browser keeps none.
 */
interface KampusShortcutsNative {
  setSnapshot(json: string | null): boolean;
}

const shortcutsNative = requireOptionalNativeModule<KampusShortcutsNative>("KampusShortcuts");

export const shortcutNote = {
  save(json: string | null): void {
    try {
      shortcutsNative?.setSnapshot(json);
    } catch {
      // The note is a convenience: without it Gemini asks the person to open Kampus.
    }
  },
};
