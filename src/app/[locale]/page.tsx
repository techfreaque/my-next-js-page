import type { JSX } from "react";

import { ChatSection } from "@/site/components/chat-section";
import { Hero } from "@/site/components/hero";
import { NowSection } from "@/site/components/now-section";
import { PathSection } from "@/site/components/path-section";
import { ProjectsSection } from "@/site/components/projects-section";
import { SiteFooter } from "@/site/components/site-footer";
import { SiteHeader } from "@/site/components/site-header";
import { scopedTranslation } from "@/site/i18n";
import { resolvePageLocale } from "@/site/page-locale";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<JSX.Element> {
  const locale = await resolvePageLocale(params);
  const { t } = scopedTranslation.scopedT(locale);
  return (
    <>
      <SiteHeader locale={locale} t={t} />
      <main id="main">
        <Hero t={t} />
        <NowSection t={t} />
        <ProjectsSection t={t} />
        <PathSection t={t} />
        <ChatSection locale={locale} t={t} />
      </main>
      <SiteFooter t={t} />
    </>
  );
}
