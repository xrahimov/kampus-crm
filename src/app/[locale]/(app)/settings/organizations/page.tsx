import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Forbidden } from "@/features/settings/forbidden";
import { OrganizationsPage } from "@/features/settings/organizations/organizations-page";
import { requireCurrentUser } from "@/server/auth/current-user";
import { listOrganizations } from "@/server/services/settings/organizations.service";
import { listReviewSignIns } from "@/server/services/settings/review-sign-ins.service";
import { listAppFaults } from "@/server/services/system/app-faults.service";
import { getAppUpdates } from "@/server/services/system/app-updates.service";
import { getSystemStatus } from "@/server/services/system/monitoring.service";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("settings.nav");
  return { title: t("organizations") };
}

/** Site owner only (A-108): the centres this server hosts, the server status (A-134) the app's faults (A-282) and its updates (A-283). */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const current = await requireCurrentUser();
  if (current.actor.isSiteOwner !== true) return <Forbidden />;
  const [organizations, status, appFaults, appUpdates, reviewSignIns] = await Promise.all([
    listOrganizations(current.actor),
    getSystemStatus(current.actor),
    listAppFaults(current.actor),
    getAppUpdates(current.actor),
    listReviewSignIns(current.actor),
  ]);
  return (
    <OrganizationsPage
      organizations={organizations}
      ownId={current.actor.organizationId}
      status={status}
      appFaults={appFaults}
      appUpdates={appUpdates}
      reviewSignIns={reviewSignIns}
    />
  );
}
