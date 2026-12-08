import { json, route } from "@/server/http/handler";
import { getAppUpdates } from "@/server/services/system/app-updates.service";

/* Site owner only (A-283); the service checks the flag, since no role grants it. */

export const GET = route({}, async ({ current }) => json(await getAppUpdates(current.actor)));
