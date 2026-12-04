import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { KampusWordmark } from "@/components/brand/logo";
import { HELP_ARTICLE_BY_SLUG } from "@/features/help/catalog";
import { getHelpContent } from "@/features/help/content";
import { HelpArticle } from "@/features/help/help-article";
import { locales } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { availableHelpVideos } from "@/server/help-videos";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = getHelpContent(locale).articles.microphoneCamera;
  return { title: text.title, description: text.summary };
}

/**
 * `/microphone`: where to allow the microphone and the camera on every device
 * (A-280). Whoever cannot be heard in a lesson is often not signed in, or
 * reads this on another device than the one that fails, so the page is open
 * to anyone; the lesson's check screen and the app's notices link here.
 */
export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const spec = HELP_ARTICLE_BY_SLUG.get("microphone-camera");
  if (!spec?.isPublic) notFound();
  const t = await getTranslations({ locale });
  return (
    <div className="mx-auto w-full max-w-4xl" data-testid="microphone-help">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b pb-5">
        <KampusWordmark name={t("app.name")} />
        <nav aria-label={t("legal.languages")} className="flex gap-1 text-sm">
          {locales.map((code) => (
            // A plain link: the page is read again from the server in the other language.
            <a
              key={code}
              href={`/${code}/microphone`}
              hrefLang={code}
              aria-current={code === locale ? "page" : undefined}
              className={cn(
                "rounded-md px-2.5 py-1 text-muted-foreground hover:bg-muted hover:text-foreground",
                code === locale && "bg-muted font-medium text-foreground",
              )}
            >
              {t(`locales.${code}`)}
            </a>
          ))}
        </nav>
      </header>
      <HelpArticle
        locale={locale}
        spec={spec}
        content={getHelpContent(locale)}
        videos={await availableHelpVideos(locale)}
      />
    </div>
  );
}
