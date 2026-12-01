import { json, route } from "@/server/http/handler";
import { removeGroupMessage } from "@/server/services/chat/group-chat.service";

type Params = { id: string; messageId: string };

/** Takes a message out of the group's chat (A-276): one's own, or anyone's for staff who look after the group. */
export const DELETE = route<undefined, Params>(
  { permission: "groups.view" },
  async ({ current, params }) => {
    await removeGroupMessage(current.actor, params.id, params.messageId);
    return json({ ok: true });
  },
);
