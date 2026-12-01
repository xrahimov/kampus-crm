import { SELF } from "@kampus/lib/video/room-view";

import type { WindowReport } from "../../../modules/kampus-call";

/*
 * Whose picture the lesson's small floating window shows (A-275). The window
 * holds one person: whoever is on the stage, else the teacher, else the first
 * of the others. Someone with a picture goes before someone whose camera is
 * off, because a window of initials tells the person nothing.
 */

export interface FloatingPerson {
  id: string;
  /** The teacher who leads the lesson. */
  host: boolean;
  /** Their camera is on, or they share a screen. */
  picture: boolean;
}

/**
 * The id of the person for the window: one of `people` (the others in the
 * lesson, without those that focus mode hides), or SELF when nobody else is
 * there. `stagePerson` is the person on the stage, if the stage holds a person.
 */
export function floatingSubject(stagePerson: string | null, people: FloatingPerson[]): string {
  const staged = people.find((p) => p.id === stagePerson);
  const host = people.find((p) => p.host);
  const order = [staged, host, ...people].filter((p): p is FloatingPerson => p !== undefined);
  return (order.find((p) => p.picture) ?? order[0])?.id ?? SELF;
}

/**
 * Why an iPhone or iPad showed no window when the person left the app (A-277):
 * "setting" when the phone was ready and did not even try, which is what the
 * person's own switch does (Settings, General, Picture in Picture); "phone"
 * for everything else. Null when the window opened.
 */
export type WindowMiss = "setting" | "phone";

export function windowMiss(report: WindowReport): WindowMiss | null {
  if (report.started) return null;
  const ready = report.found && report.supported && report.possible;
  return ready && !report.reason ? "setting" : "phone";
}

/**
 * The few words that tell support what stood in the way; the notice shows them
 * when the fault is not the person's switch.
 */
export function windowDetail(report: WindowReport): string {
  if (report.reason) return report.reason;
  if (!report.supported) return "unsupported";
  if (!report.found) return "no-view";
  if (!report.possible) return "not-possible";
  return "not-started";
}
