import type { NextRequest } from "next/server";

import { answerUpdateCheck } from "@/server/services/system/app-updates.service";

/**
 * Where an installed app asks whether there is newer code for the build it
 * is (A-283), each time it starts. Open to everyone: the app asks before
 * anybody signs in, and what it gets is the app itself.
 */
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<Response> {
  const header = (name: string) => request.headers.get(name);
  const query = request.nextUrl.searchParams;
  const host = header("x-forwarded-host") ?? header("host") ?? request.nextUrl.host;
  // Behind the proxy the app itself is reached over plain http: the proxy says what the phone used.
  const forwarded = header("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol =
    forwarded === "https" || forwarded === "http" ? `${forwarded}:` : request.nextUrl.protocol;
  try {
    return await answerUpdateCheck({
      platform: header("expo-platform") ?? query.get("platform"),
      runtimeVersion: header("expo-runtime-version") ?? query.get("runtime-version"),
      protocolVersion: Number.parseInt(header("expo-protocol-version") ?? "0", 10) || 0,
      currentUpdateId: header("expo-current-update-id"),
      embeddedUpdateId: header("expo-embedded-update-id"),
      origin: `${protocol}//${host}`,
    });
  } catch {
    // A phone that gets an error keeps the code it has, which is the right outcome.
    return Response.json({ error: "Updates are not available." }, { status: 500 });
  }
}
