import * as WebBrowser from "expo-web-browser";
import { Linking, Platform } from "react-native";

import { appLink } from "@kampus/lib/app-links";

import { API_ORIGIN } from "@/lib/api";

/*
 * Kampus addresses that reach the app (A-281). With the app installed, the
 * phone hands it a student's personal page (`https://kampus.center/class/…`)
 * and a group's lesson link (`…/student/lesson/…`) instead of opening the
 * browser. The router asks `systemPath` what to do with every address that
 * arrives; a Kampus address becomes the screen `/link`, which knows who is
 * signed in and sends the person on.
 *
 * What is kept here lives as long as the app does and no longer: a link
 * waiting for a sign-in is not something to find again next week.
 */

/** The part of an address after the host, with its question part and without the `#` part. */
function afterHost(address: string): string {
  const local = address.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/?#]*/i, "").split("#")[0] ?? "";
  return local.startsWith("/") ? local : `/${local}`;
}

/**
 * What the router should open for an address the phone handed over, or null
 * to stay on the screen the person is looking at.
 */
export function systemPath(address: string, initial: boolean): string | null {
  // The app's own links (`kampus://shortcut/…`) already name a screen.
  if (!/^https?:\/\//i.test(address)) return address;
  const to = afterHost(address);
  const link = appLink(to);
  // The way back from Payme or Click while the app's own Pay page is waiting for
  // the payment: that page is still there, and it is the one to look at.
  if (!initial && link?.kind === "class" && link.paid && isPaying(link.token)) {
    if (Platform.OS === "ios") void WebBrowser.dismissBrowser().catch(() => undefined);
    return null;
  }
  return `/link?to=${encodeURIComponent(to)}`;
}

/* ----- A link that waits for the sign-in ----- */

/** Long enough to receive a code in Telegram and type it; not a thing to obey an hour later. */
const WAIT_LIMIT = 10 * 60_000;
let waiting: { to: string; at: number } | null = null;

export function keepLink(to: string): void {
  waiting = { to, at: Date.now() };
}

/** The link someone opened before they signed in, while it is still fresh. */
export function waitingLink(): string | null {
  if (waiting && Date.now() - waiting.at > WAIT_LIMIT) waiting = null;
  return waiting?.to ?? null;
}

export function forgetLink(): void {
  waiting = null;
}

/* ----- The payment the Pay page is waiting for ----- */

let paying: string | null = null;

/** The Pay page says whose payment it is waiting for; null when it stops waiting. */
export function notePaying(token: string | null): void {
  paying = token;
}

export function isPaying(token: string): boolean {
  return paying === token;
}

/* ----- Handing a page to the browser ----- */

/** The same address twice within this time is a loop, not a person. */
const LOOP_WINDOW = 10_000;
let handed: { to: string; at: number } | null = null;

/** Only a path of Kampus itself: never an address someone wrote into a link. */
export function isSitePath(to: string | null | undefined): to is string {
  return typeof to === "string" && /^\/(?![/\\])/.test(to);
}

/**
 * Opens a page of the site in the phone's browser: what the app has no screen
 * for, and a personal page when nobody (or a teacher) is signed in. False
 * when the same page was handed over a moment ago and has come straight back.
 *
 * An iPhone opens an app's own address in Safari when the app itself asks.
 * Android would hand it back to the app, so there the page opens in the
 * browser's sheet over the app, which keeps what it is given.
 */
export async function openInBrowser(to: string): Promise<boolean> {
  const now = Date.now();
  if (handed && handed.to === to && now - handed.at < LOOP_WINDOW) return false;
  handed = { to, at: now };
  const url = `${API_ORIGIN}${to}`;
  if (Platform.OS === "android") {
    await WebBrowser.openBrowserAsync(url, { enableBarCollapsing: true });
  } else {
    await Linking.openURL(url);
  }
  return true;
}

/** For tests: nothing waits, nothing was handed over. */
export function resetLinks(): void {
  waiting = null;
  paying = null;
  handed = null;
}
