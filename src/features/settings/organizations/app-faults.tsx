"use client";

import { ChevronRight, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SERIOUS_FAULTS } from "@/lib/app-faults";
import { api } from "@/lib/api-client";
import { useDateFormat } from "@/lib/use-date-format";
import type { AppFaultsDto } from "@/server/services/system/app-faults.service";

/**
 * What the phone app reported about itself (A-282), for the site owner: the
 * same fault as one line, the newest first. A line opens to show where it
 * happened: the app's versions, the devices, the screens and the place in the
 * code.
 */
export function AppFaults({ initial }: { initial: AppFaultsDto }) {
  const t = useTranslations("settings.appFaults");
  const fmt = useDateFormat();
  const [faults, setFaults] = useState(initial);
  const [busy, setBusy] = useState(false);
  const time = (iso: string) => fmt(new Date(iso), { dateStyle: "medium", timeStyle: "short" });

  async function refresh() {
    setBusy(true);
    try {
      setFaults(await api<AppFaultsDto>(`/system/app-faults?days=${faults.days}`));
    } catch {
      // The list on the page stays as it was; the next press tries again.
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card data-testid="app-faults">
      <CardHeader className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description", { days: faults.days })}</CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          disabled={busy}
          onClick={() => void refresh()}
          data-testid="app-faults-refresh"
        >
          <RefreshCw className={busy ? "animate-spin" : undefined} />
          {t("refresh")}
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {faults.groups.length === 0 ? (
          <p className="text-sm text-muted-foreground" data-testid="app-faults-none">
            {t("none", { days: faults.days })}
          </p>
        ) : (
          <>
            <p className="text-sm" data-testid="app-faults-summary">
              {t("summary", {
                reports: faults.reports,
                serious: faults.serious,
                last24h: faults.last24h,
              })}
            </p>
            <ul className="divide-y">
              {faults.groups.map((group) => (
                <li key={group.signature} data-testid="app-fault" data-kind={group.kind}>
                  <details className="group py-2">
                    <summary className="grid cursor-pointer list-none gap-1 sm:grid-cols-[11rem_1fr_auto] sm:items-start sm:gap-3">
                      <span className="flex items-center gap-1.5">
                        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90 motion-reduce:transition-none" />
                        <Badge
                          variant={SERIOUS_FAULTS.includes(group.kind) ? "destructive" : "muted"}
                        >
                          {t(`kinds.${group.kind}`)}
                        </Badge>
                      </span>
                      <span className="min-w-0 text-sm font-medium break-words group-open:whitespace-pre-wrap">
                        {group.message}
                      </span>
                      <span className="text-xs text-muted-foreground sm:text-right">
                        {t("times", { times: group.times })},{" "}
                        {t("people", { people: group.people })}
                        <br />
                        {t("last", { time: time(group.lastAt) })}
                      </span>
                    </summary>
                    <dl className="mt-2 grid gap-x-3 gap-y-1 text-xs sm:grid-cols-[11rem_1fr]">
                      <dt className="text-muted-foreground">{t("versions")}</dt>
                      <dd>{group.versions.join("; ")}</dd>
                      <dt className="text-muted-foreground">{t("devices")}</dt>
                      <dd>{group.devices.join("; ")}</dd>
                      {group.screens.length > 0 && (
                        <>
                          <dt className="text-muted-foreground">{t("screens")}</dt>
                          <dd className="font-mono">{group.screens.join("  ")}</dd>
                        </>
                      )}
                      {group.lastWho && (
                        <>
                          <dt className="text-muted-foreground">{t("lastWho")}</dt>
                          <dd>{group.lastWho}</dd>
                        </>
                      )}
                      <dt className="text-muted-foreground">{t("first")}</dt>
                      <dd>{time(group.firstAt)}</dd>
                      <dt className="text-muted-foreground">{t("stack")}</dt>
                      <dd>
                        {group.stack ? (
                          <pre className="max-h-64 overflow-auto rounded-md bg-muted p-2 font-mono text-[11px] leading-snug whitespace-pre-wrap">
                            {group.stack}
                          </pre>
                        ) : (
                          t("noStack")
                        )}
                      </dd>
                    </dl>
                  </details>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  );
}
