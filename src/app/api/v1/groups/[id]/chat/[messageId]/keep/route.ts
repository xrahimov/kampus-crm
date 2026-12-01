import { json, route } from "@/server/http/handler";
import { keepGroupMessage } from "@/server/services/chat/group-chat.service";

type Params = { id: string; messageId: string };

/** Staff looked at a reported message and leave it in the chat (A-276). */
export const POST = route<undefined, Params>(
  { permission: "groups.view" },
  async ({ current, params }) => {
    await keepGroupMessage(current.actor, params.id, params.messageId);
    return json({ ok: true });
  },
);
