import { systemPath } from "@/features/links/incoming";

/**
 * Every address the phone hands the app passes through here before the router
 * reads it (A-281): a Kampus web address becomes the screen `/link`.
 */
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  try {
    return systemPath(path, initial);
  } catch {
    // An address nobody can read opens the app at its front door.
    return "/";
  }
}
