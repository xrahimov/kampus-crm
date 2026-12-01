import { assertSameOrigin } from "@/server/auth/csrf";
import { json, route } from "@/server/http/handler";
import { removePortalMessage } from "@/server/services/chat/group-chat.service";

type Params = { token: string; messageId: string };

/** The student takes their own message out of the chat (A-276). The link in the path is the credential. */
export const DELETE = route<undefined, Params>(
  { auth: false, skipCsrf: true },
  async ({ request, params }) => {
    assertSameOrigin(request);
    const result = await removePortalMessage(params.token, params.messageId);
    return result ? json(result) : new Response(null, { status: 404 });
  },
);
