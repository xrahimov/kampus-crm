import { json, route } from "@/server/http/handler";
import { listAppFaults } from "@/server/services/system/app-faults.service";

/* Site owner only (A-282); the service checks the flag, since no role grants it. */

export const GET = route({}, async ({ request, current }) => {
  const days = Number(request.nextUrl.searchParams.get("days") ?? "30");
  return json(await listAppFaults(current.actor, { days: Number.isFinite(days) ? days : 30 }));
});
