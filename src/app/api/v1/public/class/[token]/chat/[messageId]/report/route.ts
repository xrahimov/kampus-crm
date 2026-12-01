import { chatReportSchema } from "@/lib/validation/groups";
import { assertSameOrigin } from "@/server/auth/csrf";
import { AppError } from "@/server/errors/app-error";
import { json, route } from "@/server/http/handler";
import { fieldErrors } from "@/server/http/list-query";
import { reportPortalMessage } from "@/server/services/chat/group-chat.service";

type Params = { token: string; messageId: string };

/** The student says this message should not be in the chat (A-276); `{ reason? }`. */
export const POST = route<undefined, Params>(
  { auth: false, skipCsrf: true },
  async ({ request, params }) => {
    assertSameOrigin(request);
    const parsed = chatReportSchema.safeParse(await request.json().catch(() => ({})));
    if (!parsed.success) throw AppError.validation(fieldErrors(parsed.error.issues));
    const result = await reportPortalMessage(
      params.token,
      params.messageId,
      parsed.data.reason ?? null,
    );
    return result ? json(result, { status: 201 }) : new Response(null, { status: 404 });
  },
);
