import { prisma } from "@/server/db/prisma";
import { json, route } from "@/server/http/handler";
import { studentSessionToken } from "@/server/services/student-auth/http";
import { resolveStudentSession } from "@/server/services/student-auth/student-auth.service";
import { appFaultsSchema, recordAppFaults } from "@/server/services/system/app-faults.service";

/**
 * The phone app reports its own faults here (A-282): an error nobody caught, a
 * screen that did not draw, a run that ended without being closed. Open to
 * anyone, because the app may fail before the sign-in; when someone is signed
 * in, the report says who, so the centre can be told the fault is known.
 */
export const POST = route(
  { auth: false, skipCsrf: true, body: appFaultsSchema },
  async ({ request, body, current, ip }) => {
    const student = current
      ? null
      : await resolveStudentSession(prisma, studentSessionToken(request).token).catch(() => null);
    const sender = current
      ? { userId: current.user.id, organizationId: current.actor.organizationId }
      : student
        ? { studentAccountId: student.account.id }
        : {};
    return json(await recordAppFaults(body, sender, ip));
  },
);
