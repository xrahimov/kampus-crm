import { chatReportSchema, type ChatReportInput } from "@/lib/validation/groups";
import { json, route } from "@/server/http/handler";
import { reportGroupMessage } from "@/server/services/chat/group-chat.service";

type Params = { id: string; messageId: string };

/** The reader says this message should not be in the chat (A-276); `{ reason? }`. */
export const POST = route<ChatReportInput, Params>(
  { permission: "groups.view", body: chatReportSchema },
  async ({ current, body, params }) => {
    await reportGroupMessage(current.actor, params.id, params.messageId, body.reason ?? null);
    return json({ ok: true }, { status: 201 });
  },
);
