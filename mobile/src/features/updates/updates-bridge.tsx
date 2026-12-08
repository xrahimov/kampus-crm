import { useSegments } from "expo-router";
import * as Updates from "expo-updates";
import { useEffect, useRef } from "react";
import { AppState } from "react-native";

import { APP_VERSION } from "@/lib/api";
import { noteUpdate } from "@/lib/faults";

/*
 * Small fixes reach the app without a store build (A-283). At each start the
 * app asks Kampus's own server whether there is newer code for the build it
 * is, downloads it behind the scenes and uses it from the start after. That
 * part is the library's.
 *
 * This bridge adds what a phone needs that is rarely started afresh: after an
 * hour behind other apps it asks again, and code that has been downloaded is
 * switched to when the person comes back after ten minutes or more, unless
 * they are in a lesson. Switching returns the app to its first screen, which
 * is why it waits for a pause and never interrupts. It draws nothing.
 */

export const APPLY_AFTER_MS = 10 * 60_000;
export const CHECK_AFTER_MS = 60 * 60_000;

/** The update this run of the app is using; null for the code the store build came with. */
export function runningUpdate(): string | null {
  return Updates.isEnabled && !Updates.isEmbeddedLaunch ? Updates.updateId : null;
}

/** "1.0.0" for the build's own code, "1.0.0+1a2b3c4d" on an update: what support asks a person to read out. */
export function versionLabel(): string {
  const update = runningUpdate();
  return update ? `${APP_VERSION}+${update.slice(0, 8)}` : APP_VERSION;
}

/** What to do when the person returns to the app after `awayMs` behind other apps. */
export function onReturn(state: {
  enabled: boolean;
  pending: boolean;
  awayMs: number;
  inLesson: boolean;
}): "apply" | "check" | "nothing" {
  if (!state.enabled) return "nothing";
  if (state.pending && !state.inLesson && state.awayMs >= APPLY_AFTER_MS) return "apply";
  // Downloaded code is not asked for a second time; it waits for its pause.
  if (!state.pending && state.awayMs >= CHECK_AFTER_MS) return "check";
  return "nothing";
}

export function UpdatesBridge() {
  const { isUpdatePending } = Updates.useUpdates();
  const inLesson = (useSegments() as string[]).includes("room");
  const now = useRef({ pending: isUpdatePending, inLesson });
  useEffect(() => {
    now.current = { pending: isUpdatePending, inLesson };
  }, [isUpdatePending, inLesson]);

  // Fault reports say which code failed.
  useEffect(() => {
    noteUpdate(runningUpdate());
  }, []);

  useEffect(() => {
    if (!Updates.isEnabled) return;
    let wentAway: number | null = null;
    const subscription = AppState.addEventListener("change", (state) => {
      if (state !== "active") {
        wentAway ??= Date.now();
        return;
      }
      const awayMs = wentAway === null ? 0 : Date.now() - wentAway;
      wentAway = null;
      const step = onReturn({ enabled: true, awayMs, ...now.current });
      if (step === "apply") {
        void Updates.reloadAsync().catch(() => undefined);
      } else if (step === "check") {
        // No network, or nothing new: the app goes on as it is.
        void Updates.checkForUpdateAsync()
          .then((found) => (found.isAvailable ? Updates.fetchUpdateAsync() : undefined))
          .catch(() => undefined);
      }
    });
    return () => subscription.remove();
  }, []);

  return null;
}
