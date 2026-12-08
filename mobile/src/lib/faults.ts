import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from "expo-application";
import * as Device from "expo-device";
import { getLocales } from "expo-localization";
import { AppState, Platform, type AppStateStatus } from "react-native";

import {
  FAULT_BATCH_MAX,
  FAULT_MESSAGE_MAX,
  FAULT_STACK_MAX,
  SERIOUS_FAULTS,
  faultSignature,
  scrubFaultText,
  type FaultAppInfo,
  type FaultKind,
  type FaultReport,
} from "@kampus/lib/app-faults";

import { ApiError, apiUrl, NetworkError, sessionHeaders } from "./api";

/*
 * The app reports its own faults to Kampus (A-282): an error nobody caught, a
 * screen that failed to draw, a run that ended without being closed. A report
 * says what the code said and on which screen, never what a person typed or
 * saw; it goes to the Kampus server and nowhere else.
 *
 * A fault is written to the phone first and sent after: an app that is about
 * to close has no time to wait for the network, so the report leaves at the
 * next start. Nothing in here may throw: a reporter that fails must not
 * become the fault.
 */

const KEY = "kampus.faults";
/** Faults gather for a moment, so a burst is one request. */
const SEND_AFTER_MS = 3000;
const SCREEN_SAVE_MS = 2000;

interface Kept {
  /** Set while the app is open in front of the person; still set at the next start = it did not close itself. */
  running: { at: string; screen: string | null } | null;
  queue: FaultReport[];
}

let kept: Kept = { running: null, queue: [] };
let screen: string | null = null;
let update: string | null = null;
let started = false;
let sending = false;
let sendTimer: ReturnType<typeof setTimeout> | null = null;
let screenTimer: ReturnType<typeof setTimeout> | null = null;

function save(): void {
  void AsyncStorage.setItem(KEY, JSON.stringify(kept)).catch(() => undefined);
}

function appInfo(): FaultAppInfo {
  let locale: string | null = null;
  try {
    locale = getLocales()[0]?.languageTag ?? null;
  } catch {
    // No locale information on this device.
  }
  return {
    platform: Platform.OS === "ios" ? "ios" : Platform.OS === "android" ? "android" : "web",
    version: Application.nativeApplicationVersion ?? "1.0.0",
    build: Application.nativeBuildVersion ?? null,
    update,
    osVersion: Device.osVersion ?? null,
    device: Device.modelName ?? Device.modelId ?? null,
    locale,
  };
}

function textOf(error: unknown): { message: string; stack: string | null } {
  if (error instanceof Error) {
    const name = error.name && error.name !== "Error" ? `${error.name}: ` : "";
    return { message: `${name}${error.message}`, stack: error.stack ?? null };
  }
  if (typeof error === "string") return { message: error, stack: null };
  try {
    return { message: JSON.stringify(error) ?? String(error), stack: null };
  } catch {
    return { message: String(error), stack: null };
  }
}

/** A request that failed or was given up is the network's news, not a fault of the code. */
function isOrdinary(error: unknown): boolean {
  return (
    error instanceof ApiError ||
    error instanceof NetworkError ||
    (error instanceof Error && error.name === "AbortError")
  );
}

/** Notes a fault: kept on the phone at once, sent in a moment. */
export function noteFault(kind: FaultKind, error: unknown, at = new Date()): void {
  try {
    if (kind !== "closed" && isOrdinary(error)) return;
    const said = textOf(error);
    const report: FaultReport = {
      kind,
      message: scrubFaultText(said.message).slice(0, FAULT_MESSAGE_MAX) || "(no message)",
      stack: said.stack ? scrubFaultText(said.stack).slice(0, FAULT_STACK_MAX) : null,
      screen,
      at: at.toISOString(),
      count: 1,
    };
    const signature = faultSignature(report);
    const same = kept.queue.find((one) => faultSignature(one) === signature);
    if (same) same.count = (same.count ?? 1) + 1;
    else if (kept.queue.length < FAULT_BATCH_MAX) kept.queue.push(report);
    else if (SERIOUS_FAULTS.includes(kind)) {
      // A full list keeps what a person noticed over what they did not.
      const spare = kept.queue.findIndex((one) => !SERIOUS_FAULTS.includes(one.kind));
      if (spare >= 0) kept.queue[spare] = report;
    }
    // An app that an error is closing will not reach "in the background": the next
    // start must not report the same ending a second time.
    if (kind === "fatal") kept.running = null;
    save();
    if (sendTimer) clearTimeout(sendTimer);
    sendTimer = setTimeout(() => void sendFaults(), kind === "fatal" ? 0 : SEND_AFTER_MS);
  } catch {
    // Never the reporter's own fault.
  }
}

/** Sends what is kept. Kept again when the server cannot be reached; dropped when it refuses the report itself. */
export async function sendFaults(): Promise<void> {
  if (sending || kept.queue.length === 0) return;
  sending = true;
  const batch = kept.queue.slice(0, FAULT_BATCH_MAX);
  try {
    const response = await fetch(apiUrl("/public/app-faults"), {
      method: "POST",
      headers: { ...sessionHeaders(), "Content-Type": "application/json" },
      credentials: "omit",
      body: JSON.stringify({ app: appInfo(), faults: batch }),
    });
    // Taken, or refused for what it says: either way it is not sent again. A busy or
    // broken server (429, 5xx) gets it at the next occasion.
    if (
      response.ok ||
      (response.status >= 400 && response.status < 500 && response.status !== 429)
    ) {
      kept.queue = kept.queue.filter((one) => !batch.includes(one));
      save();
    }
  } catch {
    // No network: the reports wait on the phone.
  } finally {
    sending = false;
  }
}

/** The screen in front of the person, as the router names it ("/student/class/[token]"). */
export function noteScreen(pattern: string): void {
  screen = pattern.slice(0, 200);
  if (!kept.running) return;
  kept.running.screen = screen;
  if (screenTimer) return;
  screenTimer = setTimeout(() => {
    screenTimer = null;
    save();
  }, SCREEN_SAVE_MS);
}

/** The over-the-air update the app runs, when it is not the build's own code. */
export function noteUpdate(id: string | null): void {
  update = id;
}

function onAppState(state: AppStateStatus): void {
  if (state === "active") {
    kept.running = { at: new Date().toISOString(), screen };
    save();
    return;
  }
  // Behind another app the phone may end Kampus whenever it likes: that is no fault.
  kept.running = null;
  save();
  void sendFaults();
}

type ErrorHandler = (error: unknown, isFatal?: boolean) => void;
interface Hooks {
  ErrorUtils?: {
    getGlobalHandler?: () => ErrorHandler | undefined;
    setGlobalHandler?: (handler: ErrorHandler) => void;
  };
  HermesInternal?: {
    enablePromiseRejectionTracker?: (options: {
      allRejections: boolean;
      onUnhandled: (id: number, rejection: unknown) => void;
      onHandled: (id: number) => void;
    }) => void;
  };
}

/**
 * Starts the reporter, once, before the first screen: reads what the last
 * run left, listens for errors nobody catches, and watches whether the app is
 * in front. `watchRuns` is off in development, where a reload looks like an
 * app that closed by itself.
 */
export async function startFaultReports(options: { watchRuns?: boolean } = {}): Promise<void> {
  if (started) return;
  started = true;
  const watchRuns = options.watchRuns ?? (Platform.OS !== "web" && !__DEV__);
  try {
    const hooks = globalThis as unknown as Hooks;
    const before = hooks.ErrorUtils?.getGlobalHandler?.();
    hooks.ErrorUtils?.setGlobalHandler?.((error, isFatal) => {
      noteFault(isFatal ? "fatal" : "error", error);
      before?.(error, isFatal);
    });
    // In development React Native shows these itself; in a build nobody would hear them.
    if (!__DEV__) {
      hooks.HermesInternal?.enablePromiseRejectionTracker?.({
        allRejections: true,
        onUnhandled: (_id, rejection) => noteFault("promise", rejection),
        onHandled: () => undefined,
      });
    }
  } catch {
    // A phone without these hooks still runs the app.
  }

  try {
    const raw = await AsyncStorage.getItem(KEY);
    const last = raw ? (JSON.parse(raw) as Partial<Kept>) : null;
    // Faults noted while the phone was still being read come after the ones it kept.
    const noted = kept.queue;
    kept = { running: null, queue: Array.isArray(last?.queue) ? last.queue : [] };
    for (const one of noted) if (kept.queue.length < FAULT_BATCH_MAX) kept.queue.push(one);
    if (watchRuns && last?.running?.at) {
      const before = screen;
      screen = typeof last.running.screen === "string" ? last.running.screen : null;
      noteFault(
        "closed",
        "The app's last run ended while it was open, without being closed.",
        new Date(last.running.at),
      );
      screen = before;
    }
  } catch {
    kept = { running: null, queue: kept.queue };
  }

  if (watchRuns) {
    if (AppState.currentState === "active") onAppState("active");
    AppState.addEventListener("change", onAppState);
  }
  // A moment later the kept sign-in is known, and the report can say whose phone it was.
  if (sendTimer) clearTimeout(sendTimer);
  sendTimer = setTimeout(() => void sendFaults(), SEND_AFTER_MS);
}

/** For tests: a reporter that has seen nothing. */
export function resetFaults(): void {
  kept = { running: null, queue: [] };
  screen = null;
  update = null;
  started = false;
  sending = false;
  if (sendTimer) clearTimeout(sendTimer);
  if (screenTimer) clearTimeout(screenTimer);
  sendTimer = null;
  screenTimer = null;
}

/** For tests: what waits on the phone. */
export function keptFaults(): Readonly<Kept> {
  return kept;
}
