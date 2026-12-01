import { assertSameOrigin } from "@/server/auth/csrf";
import { json, route } from "@/server/http/handler";
import { hidePortalAuthor } from "@/server/services/chat/group-chat.service";

type Params = { token: string; messageId: string };

/** The student stops seeing the messages of the classmate who wrote this one (A-276). */
export const POST = route<undefined, Params>(
  { auth: false, skipCsrf: true },
  async ({ request, params }) => {
    assertSameOrigin(request);
    const result = await hidePortalAuthor(params.token, params.messageId);
    return result ? json(result, { status: 201 }) : new Response(null, { status: 404 });
  },
);
