import { useEffect, useMemo, useState } from "react";
import {
  Dimensions,
  PermissionsAndroid,
  PixelRatio,
  Platform,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import InCallManager from "react-native-incall-manager";
import { mediaDevices, registerGlobals, RTCView } from "react-native-webrtc";

import { SCREEN_MAX_WIDTH } from "@kampus/lib/video/call-engine";

import {
  broadcast,
  callService,
  lessonSound,
  lessonWindow,
  type SoundWord,
  type WindowReport,
} from "../../../modules/kampus-call";

import { startBroadcast } from "./ios-broadcast";

/*
 * What a lesson room needs from the phone (A-207): WebRTC itself, a view that
 * draws a camera picture, and the loudspeaker. The call engine is the site's
 * own (`@kampus/lib/video/call-engine`); it expects a browser's names
 * (RTCPeerConnection, MediaStream, navigator.mediaDevices), which
 * `registerGlobals` puts in place here.
 *
 * The web build of the app gets `platform.tsx` instead, where the browser has
 * all of this already.
 */

let registered = false;

/** Makes WebRTC available under the names a browser uses. Safe to call again. */
export function prepareCalls(): void {
  if (registered) return;
  registerGlobals();
  // An iPhone keeps its camera for the others while the lesson floats over another app (A-275).
  if (Platform.OS === "ios") {
    lessonWindow.keepCamera();
    // The lesson's sound goes on while another app plays its own (A-279).
    lessonSound.mix();
  }
  registered = true;
}

/** Whether this device can run a lesson room at all. */
export const CALLS_AVAILABLE = true;

/** A phone's stream knows the address its picture is drawn from. */
interface NativeStream {
  toURL(): string;
}

/** Draws the picture of a stream: a camera, or a shared screen. */
export function StreamView({
  stream,
  mirror = false,
  fit = "cover",
  floats = false,
  style,
  testID,
}: {
  stream: MediaStream;
  /** Your own front camera is shown like a mirror. */
  mirror?: boolean;
  /** "contain" keeps the whole picture (a shared screen); "cover" fills the tile. */
  fit?: "cover" | "contain";
  /** The web build has no sound from a picture unless told; a phone plays it by itself. */
  muted?: boolean;
  /**
   * An iPhone or iPad carries this picture on as a small floating window when
   * the person goes to another app (A-275). One picture at a time.
   */
  floats?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  // The native view reads the stream's tracks when it is given the address, so a
  // picture that arrives later (or a switched camera) needs a fresh view: the key.
  // The floating window is set up when the view is made, so it is part of the key too.
  const track = stream.getVideoTracks()[0];
  const floating = Platform.OS === "ios" && floats;
  const [shape, setShape] = useState<WindowShape | null>(null);
  const iosPIP = useMemo(() => (floating ? floatingWindow(shape) : undefined), [floating, shape]);
  return (
    <RTCView
      key={`${track?.id ?? "none"}:${floating ? "floats" : "stays"}`}
      streamURL={(stream as unknown as NativeStream).toURL()}
      mirror={mirror}
      objectFit={fit}
      iosPIP={iosPIP}
      onDimensionsChange={
        floating
          ? (event) => {
              const { width, height } = event.nativeEvent;
              if (width > 0 && height > 0) {
                setShape((had) =>
                  had && had.width === width && had.height === height ? had : { width, height },
                );
              }
            }
          : undefined
      }
      style={style}
      testID={testID}
    />
  );
}

interface WindowShape {
  width: number;
  height: number;
}

/** A laptop's camera and a shared screen are wide; the window starts out so. */
const WIDE: WindowShape = { width: 640, height: 360 };

/**
 * What an iPhone is told about the floating window (A-275, A-277). It opens
 * when the app leaves the screen and closes when it comes back. The phone
 * wants to know the window's shape beforehand: the picture's own once it is
 * known, a wide one until then.
 */
function floatingWindow(shape: WindowShape | null) {
  return {
    enabled: true,
    startAutomatically: true,
    stopAutomatically: true,
    preferredSize: shape ?? WIDE,
  };
}

/**
 * The floating window's place in a tile whose person has no picture (A-277):
 * an iPhone opens the window from a video view, so a camera that is off would
 * mean no window, and without the window the phone stops this person's own
 * camera. The view draws nothing; the window shows the person's name, which
 * native code writes (`floatingLesson.watch`). Nothing on Android.
 */
export function FloatingAnchor({ style }: { style?: StyleProp<ViewStyle> }) {
  if (Platform.OS !== "ios") return null;
  return (
    <RTCView iosPIP={NAMED_WINDOW} pointerEvents="none" style={style} testID="floating-anchor" />
  );
}

const NAMED_WINDOW = floatingWindow(null);

/**
 * The lesson over other apps (A-275). On Android the app itself shrinks into a
 * small window: the room says when that is wanted and asks here whether it is
 * that window now, to draw itself small. An iPhone floats one picture by
 * itself (`floats` above), and the room there never becomes small.
 */
export const floatingLesson = {
  /** Android: leaving the app during a lesson opens the small window. */
  allow(on: boolean): void {
    if (Platform.OS === "android") lessonWindow.allow(on);
  },
  /**
   * iPhone and iPad: watches whether the window opens when the person leaves
   * the app (A-277). `name` is the person in the window, shown while they have
   * no picture. `on` false ends the watching.
   */
  watch(on: boolean, name: string): void {
    if (Platform.OS === "ios") lessonWindow.watch(on, name);
  },
  /** Hears what the phone did with the window each time the person left the app. */
  hear(listener: (report: WindowReport) => void): () => void {
    if (Platform.OS !== "ios") return () => undefined;
    return lessonWindow.hear(listener);
  },
};

/**
 * What took the lesson's sound on an iPhone or iPad, and for how long (A-279):
 * heard when the sound is back. Another app's playing no longer takes it; a
 * phone call, Siri or an alarm still does.
 */
export const callSound = {
  hear(listener: (word: SoundWord) => void): () => void {
    if (Platform.OS !== "ios") return () => undefined;
    return lessonSound.hear(listener);
  },
};

/**
 * True while the app is the small floating window (Android). The phone is asked
 * on every drawing; Android's word that the window opened or closed, and a new
 * window size (an old phone may send no word), are what make the room draw again.
 */
export function useFloatingLesson(): boolean {
  const [, heard] = useState(0);
  useWindowDimensions();
  useEffect(() => {
    if (Platform.OS !== "android") return;
    return lessonWindow.listen(() => heard((count) => count + 1));
  }, []);
  return Platform.OS === "android" && lessonWindow.active();
}

/** A phone plays everyone's sound by itself; only the web build needs an element for it. */
export function RemoteAudio(_props: { stream: MediaStream }) {
  return null;
}

/** What the phone's notice says while a lesson runs with another app in front. */
export interface CallWords {
  title: string;
  text: string;
  channel: string;
}

/**
 * The loudspeaker and a screen that stays awake, from joining until leaving. On
 * Android the lesson also runs as a foreground service (A-208): without it the
 * phone silences the microphone as soon as another app is in front.
 */
/** Counts lessons started and left, so an answer that comes late belongs to no lesson. */
let lessonRun = 0;

export const callAudio = {
  start(words: CallWords): void {
    try {
      InCallManager.start({ media: "video" });
      InCallManager.setKeepScreenOn(true);
    } catch {
      // No audio routing on this device: the call still works on the default output.
    }
    // After the loudspeaker is chosen: that call sets the sound up without the mixing.
    if (Platform.OS === "ios") lessonSound.keep(true);
    if (Platform.OS === "android") {
      const run = ++lessonRun;
      callService.start(words);
      // The notice is how the person comes back to the lesson; Android 13 asks before
      // showing any. A "no" changes nothing else: the service runs either way. A "yes"
      // comes after the service has started, when Android has already dropped its
      // notice, so the service is told once more and puts the notice up.
      if (Number(Platform.Version) >= 33) {
        void PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS)
          .then((result) => {
            if (result === PermissionsAndroid.RESULTS.GRANTED && run === lessonRun) {
              callService.start(words);
            }
          })
          .catch(() => undefined);
      }
    }
  },
  stop(): void {
    if (Platform.OS === "ios") lessonSound.keep(false);
    try {
      InCallManager.setKeepScreenOn(false);
      InCallManager.stop();
    } catch {
      // Nothing was started.
    }
    if (Platform.OS === "android") {
      lessonRun += 1;
      callService.stop();
    }
  },
};

/** The names a browser gives a capture that did not start; the phone gives them as the message. */
const CAPTURE_ERRORS = new Set([
  "NotAllowedError",
  "AbortError",
  "NotReadableError",
  "NotFoundError",
  "SecurityError",
]);

/** A refusal from the phone, named the way the call engine sorts a browser's. */
export function captureError(error: unknown): { name: string; message: string } {
  const message =
    typeof error === "object" && error !== null && "message" in error ? String(error.message) : "";
  const name =
    typeof error === "object" && error !== null && "name" in error ? String(error.name) : "";
  if (CAPTURE_ERRORS.has(name)) return { name, message };
  if (CAPTURE_ERRORS.has(message)) return { name: message, message: "" };
  return { name: "Error", message: message || String(error) };
}

/** How much to shrink a screen whose longer side has this many pixels, so no more than Full HD goes out. */
export function captureScale(longestSidePx: number): number {
  if (!(longestSidePx > SCREEN_MAX_WIDTH)) return 1;
  return Math.round((SCREEN_MAX_WIDTH / longestSidePx) * 100) / 100;
}

/** A track of this phone's own, which the app must let go of by hand. */
interface OwnTrack {
  stop(): void;
  release(): void;
}

/**
 * Makes ending a shared screen end Android's capture as well (A-268). On a
 * phone `stop()` only switches a track off: the capture, and with it the
 * foreground service and its notice "Kampus is sharing your screen", last until
 * the track is released. The call engine is the site's and knows only `stop()`,
 * so the release is hung on it here, a moment later, when the engine has put
 * the camera back on the line.
 */
export function releaseWhenStopped(tracks: OwnTrack[], afterMs = 300): void {
  for (const track of tracks) {
    const stop = track.stop.bind(track);
    let released = false;
    track.stop = () => {
      stop();
      if (released) return;
      released = true;
      setTimeout(() => track.release(), afterMs);
    };
  }
}

/**
 * Sharing this device's screen. Android (A-208) asks the person once per share
 * ("Start recording or casting?") and then captures whatever is in front, also
 * other apps. An iPhone or iPad (A-223) opens the system's "Screen Broadcast"
 * sheet with Kampus chosen; after "Start Broadcast" the app's extension hands
 * the screen over, also while other apps are in front.
 */
export const screenShare = {
  available: Platform.OS === "android" || (Platform.OS === "ios" && broadcast.available),
  async open(): Promise<MediaStream> {
    if (Platform.OS === "ios") {
      // Rejects like a closed picker when the person does not start the broadcast.
      await startBroadcast();
      try {
        return (await mediaDevices.getDisplayMedia({})) as unknown as MediaStream;
      } catch (error) {
        throw captureError(error);
      }
    }
    const screen = Dimensions.get("screen");
    const longest = Math.max(screen.width, screen.height) * PixelRatio.get();
    try {
      const stream = await mediaDevices.getDisplayMedia({
        android: { resolutionScale: captureScale(longest) },
      });
      releaseWhenStopped(stream.getTracks());
      return stream as unknown as MediaStream;
    } catch (error) {
      throw captureError(error);
    }
  },
};
