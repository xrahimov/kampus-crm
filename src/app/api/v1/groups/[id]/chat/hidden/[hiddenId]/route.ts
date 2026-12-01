import { json, route } from "@/server/http/handler";
import { showGroupAuthor } from "@/server/services/chat/group-chat.service";

type Params = { id: string; hiddenId: string };

/** Brings a hidden student's messages back into the reader's chat (A-276). */
export const DELETE = route<undefined, Params>(
  { permission: "groups.view" },
  async ({ current, params }) => {
    await showGroupAuthor(current.actor, params.id, params.hiddenId);
    return json({ ok: true });
  },
);
