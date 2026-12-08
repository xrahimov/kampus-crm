"use client";

import { RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api-client";
import { useDateFormat } from "@/lib/use-date-format";
import type { AppUpdatesDto } from "@/server/services/system/app-updates.service";

/** The first letters of a runtime version or an update's id: enough to tell two apart by eye. */
const brief = (value: string) => value.slice(0, 8);

/**
 * Updates for installed apps (A-283), for the site owner: what is on the
 * server, and what the apps people have are running, counted by their starts.
 */
export function AppUpdates({ initial }: { initial: AppUpdatesDto }) {
  const t = useTranslations("settings.appUpdates");
  const fmt = useDateFormat();
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const time = (iso: string) => fmt(new Date(iso), { dateStyle: "medium", timeStyle: "short" });

  async function refresh() {
    setBusy(true);
    try {
      setData(await api<AppUpdatesDto>("/system/app-updates"));
    } catch {
      // The card stays as it was; the next press tries again.
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card data-testid="app-updates">
      <CardHeader className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description", { days: data.days })}</CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          disabled={busy}
          onClick={() => void refresh()}
          data-testid="app-updates-refresh"
        >
          <RefreshCw className={busy ? "animate-spin" : undefined} />
          {t("refresh")}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.updates.length === 0 ? (
          <p className="text-sm text-muted-foreground" data-testid="app-updates-none">
            {t("none")}
          </p>
        ) : (
          <ul className="divide-y">
            {data.updates.map((update) => (
              <li
                key={update.id}
                className="grid gap-1 py-2 sm:grid-cols-[1fr_auto] sm:gap-3"
                data-testid="app-update"
              >
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-medium break-words">
                    {update.rollBack ? (
                      <Badge variant="secondary" className="mr-2">
                        {t("rollBack")}
                      </Badge>
                    ) : null}
                    {update.message || brief(update.id)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("for")}{" "}
                    {update.platforms
                      .map((one) =>
                        t("build", {
                          platform: t(`platforms.${one.platform}`),
                          runtime: brief(one.runtimeVersion),
                        }),
                      )
                      .join("; ")}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground sm:text-right">
                  {t("made", { time: time(update.createdAt) })}
                  <br />
                  <span className="font-mono">{brief(update.id)}</span>
                  {update.commit ? `, ${t("commit", { commit: update.commit.slice(0, 7) })}` : ""}
                  <br />
                  {t("starts", { starts: update.starts })}
                </p>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2 rounded-lg border p-3" data-testid="app-builds">
          <h3 className="text-sm font-semibold">{t("builds")}</h3>
          {data.builds.length === 0 ? (
            <p className="text-xs text-muted-foreground">{t("buildsNone", { days: data.days })}</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {data.builds.map((build) => (
                <li
                  key={`${build.platform}-${build.runtimeVersion}`}
                  className="flex flex-wrap justify-between gap-x-3"
                  data-testid="app-build"
                >
                  <span>
                    {t("build", {
                      platform: t(`platforms.${build.platform}`),
                      runtime: brief(build.runtimeVersion),
                    })}
                  </span>
                  <span className="text-muted-foreground">
                    {t("buildStarts", { starts: build.starts })},{" "}
                    {build.newestId ? t("onNewest", { count: build.onNewest }) : t("noUpdateFor")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
