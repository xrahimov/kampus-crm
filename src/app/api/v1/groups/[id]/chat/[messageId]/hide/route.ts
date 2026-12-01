import { json, route } from "@/server/http/handler";
import { hideGroupAuthor } from "@/server/services/chat/group-chat.service";

type Params = { id: string; messageId: string };

/** The reader stops seeing the messages of the student who wrote this one (A-276). */
export const POST = route<undefined, Params>(
  { permission: "groups.view" },
  async ({ current, params }) => {
    await hideGroupAuthor(current.actor, params.id, params.messageId);
    return json({ ok: true }, { status: 201 });
  },
);
