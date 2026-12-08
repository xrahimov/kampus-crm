/*
 * Fault reports from the phone app (A-282): what a report holds, shared by
 * the app that writes it and the server that keeps it.
 *
 * A report says what went wrong in the app's own words (an error's message
 * and where in the code it rose), on which screen, and on what kind of
 * device. It never carries what a person typed or saw, and anything that
 * looks like a key is cut out before it leaves the phone and again when it
 * arrives.
 */

/**
 * - `error`: an error nobody caught; the app went on.
 * - `fatal`: an error nobody caught that ended the app.
 * - `promise`: something asked in the background failed and nobody was listening.
 * - `render`: a screen failed to draw; the person saw "Something went wrong".
 * - `closed`: the app's last run ended while it was open, without being closed.
 */
export const FAULT_KINDS = ["error", "fatal", "promise", "render", "closed"] as const;
export type FaultKind = (typeof FAULT_KINDS)[number];

/** The kinds a person noticed: the app closed or a screen did not draw. */
export const SERIOUS_FAULTS: readonly FaultKind[] = ["fatal", "render", "closed"];

export const FAULT_MESSAGE_MAX = 500;
export const FAULT_STACK_MAX = 6000;
/** How many reports one request may carry. */
export const FAULT_BATCH_MAX = 20;

export interface FaultReport {
  kind: FaultKind;
  message: string;
  stack?: string | null;
  /** The screen as the router names it, "/student/class/[token]". */
  screen?: string | null;
  /** When it happened, ISO. */
  at: string;
  /** How often the same fault was seen before the report was sent. */
  count?: number;
}

export interface FaultAppInfo {
  platform: "ios" | "android" | "web";
  version: string;
  build?: string | null;
  /** The over-the-air update the app runs, when it is not the build's own code. */
  update?: string | null;
  osVersion?: string | null;
  device?: string | null;
  locale?: string | null;
}

/**
 * Cuts out what could open something: a personal page's token in an address,
 * a `token=` or `code=` value, a Bearer header, and any long run of letters
 * and digits that reads like a key.
 */
export function scrubFaultText(text: string): string {
  return text
    .replace(/(\/class\/(?:trial\/)?)[A-Za-z0-9_-]{8,}/g, "$1…")
    .replace(/((?:token|code|secret|password|key)["']?\s*[=:]\s*["']?)[^\s"'&,;)]+/gi, "$1…")
    .replace(/(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi, "$1…")
    .replace(/\b(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{32,}\b/g, "…")
    .replace(/\+?\d[\d\s()-]{9,}\d/g, "…");
}

/** The first line of a stack that names a place in code, without its position numbers. */
function firstFrame(stack: string | null | undefined): string {
  const line = (stack ?? "")
    .split("\n")
    .map((one) => one.trim())
    .find((one) => one.startsWith("at ") || one.includes("@"));
  return (line ?? "").replace(/:\d+(?::\d+)?\)?$/, "").slice(0, 160);
}

/**
 * What makes two reports the same fault: its kind, its message with the
 * numbers taken out, and the first place in the code. Short and readable,
 * so it can be compared by eye.
 */
export function faultSignature(report: Pick<FaultReport, "kind" | "message" | "stack">): string {
  const message = report.message.replace(/\d+/g, "0").slice(0, 200);
  const text = `${report.kind}|${message}|${firstFrame(report.stack)}`;
  // A small, stable hash (djb2): the same on the phone and on the server.
  let hash = 5381;
  for (let i = 0; i < text.length; i += 1) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
  return (hash >>> 0).toString(36).padStart(7, "0");
}
