import type { NextRequest } from "next/server";

import { appUpdateFile } from "@/server/app-updates";

type Context = { params: Promise<{ id: string; path: string[] }> };

/**
 * One file of an update for installed apps (A-283): the app's code or a
 * picture. Open to everyone, like the app in the store. A file never changes
 * under its address, so a phone may keep it for ever.
 */
export async function GET(_request: NextRequest, context: Context): Promise<Response> {
  const { id, path } = await context.params;
  const file = await appUpdateFile(id, path.join("/"));
  if (!file) return new Response(null, { status: 404 });
  return new Response(file.stream, {
    status: 200,
    headers: {
      "content-type": file.contentType,
      "content-length": String(file.size),
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
      "x-robots-tag": "noindex",
    },
  });
}
