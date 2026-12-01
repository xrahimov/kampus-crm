import { SELF } from "@kampus/lib/video/room-view";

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
