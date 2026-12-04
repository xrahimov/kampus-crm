import { createElement, useCallback } from "react";
import { StyleSheet, type StyleProp, type ViewStyle } from "react-native";

import type { SoundWord, WindowReport } from "../../../modules/kampus-call";

/*
 * The web build's side of `platform.native.tsx` (A-207): a browser already has
 * WebRTC, so nothing is registered, and a picture is a <video> element.
 */

export function prepareCalls(): void {
  // A browser has RTCPeerConnection and navigator.mediaDevices already.
}

export const CALLS_AVAILABLE: boolean =
  typeof navigator !== "undefined" &&
  typeof RTCPeerConnection !== "undefined" &&
  Boolean(navigator.mediaDevices);

/** Gives an element its stream and starts it; a browser may hold playing back until a tap. */
function useStreamRef<T extends HTMLMediaElement>(stream: MediaStream) {
  return useCallback(
    (element: T | null) => {
      if (!element) return;
      if (element.srcObject !== stream) element.srcObject = stream;
      void element.play().catch(() => undefined);
    },
    [stream],
  );
}

/** Draws the picture of a stream in a <video> element. */
export function StreamView({
  stream,
  mirror = false,
  fit = "cover",
  muted = true,
  style,
  testID,
}: {
  stream: MediaStream;
  mirror?: boolean;
  fit?: "cover" | "contain";
  /** Pictures are silent; everyone's sound plays through `RemoteAudio`. */
  muted?: boolean;
  /** A phone's floating window (A-275); a browser has none here. */
  floats?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const attach = useStreamRef<HTMLVideoElement>(stream);
  return createElement("video", {
    ref: attach,
    autoPlay: true,
    playsInline: true,
    muted,
    "data-testid": testID,
    style: {
      ...(StyleSheet.flatten(style) as object),
      objectFit: fit,
      transform: mirror ? "scaleX(-1)" : undefined,
      backgroundColor: "transparent",
    },
  });
}

/** The lesson over other apps (A-275) is the phone's; the web build stays as it is. */
export const floatingLesson = {
  allow(_on: boolean): void {},
  watch(_on: boolean, _name: string): void {},
  hear(_listener: (report: WindowReport) => void): () => void {
    return () => undefined;
  },
};

/** Only an iPhone or iPad gives the lesson's sound away to other apps (A-279); a browser has nothing to say. */
export const callSound = {
  hear(_listener: (word: SoundWord) => void): () => void {
    return () => undefined;
  },
};

/** An iPhone's floating window needs a video view to open from; a browser has no such window. */
export function FloatingAnchor(_props: { style?: StyleProp<ViewStyle> }) {
  return null;
}

export function useFloatingLesson(): boolean {
  return false;
}

/** Someone's sound, apart from their picture (a student hidden by focus mode is still heard). */
export function RemoteAudio({ stream }: { stream: MediaStream }) {
  const attach = useStreamRef<HTMLAudioElement>(stream);
  return createElement("audio", { ref: attach, autoPlay: true, style: { display: "none" } });
}

/** What the phone's notice says while a lesson runs; a browser shows none. */
export interface CallWords {
  title: string;
  text: string;
  channel: string;
}

/** A browser picks its own output and keeps the tab awake while a call runs. */
export const callAudio = {
  start(_words: CallWords): void {},
  stop(): void {},
};

/** A browser has its own picker for a screen, a window or a tab; the engine opens it. */
export const screenShare: { available: boolean; open?: () => Promise<MediaStream> } = {
  available: typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getDisplayMedia),
};
