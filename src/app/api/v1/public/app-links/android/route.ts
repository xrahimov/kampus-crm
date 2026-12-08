import { androidAssetLinks, certFingerprints } from "@/lib/app-links";

/**
 * What Google reads at `/.well-known/assetlinks.json` (A-281): the app that
 * may open Kampus addresses on Android, named by the certificate Google Play
 * signs it with (the setting ANDROID_APP_CERTS). Without the setting the list
 * is empty and Android keeps opening the browser.
 */
export const dynamic = "force-dynamic";

export function GET(): Response {
  return Response.json(androidAssetLinks(certFingerprints(process.env.ANDROID_APP_CERTS)), {
    headers: { "cache-control": "public, max-age=3600" },
  });
}
