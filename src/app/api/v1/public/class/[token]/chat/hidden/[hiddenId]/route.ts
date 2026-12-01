import { assertSameOrigin } from "@/server/auth/csrf";
import { json, route } from "@/server/http/handler";
import { showPortalAuthor } from "@/server/services/chat/group-chat.service";

type Params = { token: string; hiddenId: string };

/** Brings a hidden classmate's messages back into the student's chat (A-276). */
export const DELETE = route<undefined, Params>(
  { auth: false, skipCsrf: true },
  async ({ request, params }) => {
    assertSameOrigin(request);
    const result = await showPortalAuthor(params.token, params.hiddenId);
    return result ? json(result) : new Response(null, { status: 404 });
  },
);
