import { appleAssociation } from "@/lib/app-links";

/**
 * What Apple reads at `/.well-known/apple-app-site-association` (A-281): the
 * Kampus addresses an iPhone or iPad hands to the app. Apple's servers fetch
 * it, not the phone, and keep their copy for about a day. It is the same for
 * everyone and reads nothing: no sign-in, no database.
 */
export function GET(): Response {
  return Response.json(appleAssociation(), {
    headers: { "cache-control": "public, max-age=3600" },
  });
}
