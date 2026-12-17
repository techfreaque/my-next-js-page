import "../globals.css";

import type { Metadata, Viewport } from "next";
import { htmlLang } from "next-vibe/core/i18n/core/language-utils";
import { ThemeProvider } from "next-vibe/ui/components/theme-provider";
import type { JSX, ReactNode } from "react";

import { scopedTranslation } from "@/site/i18n";
import { SITE_LOCALES } from "@/site/locales";
import { resolvePageLocale } from "@/site/page-locale";

const SITE_URL = "https://max.a42.ch";

export const dynamicParams = false;

export function generateStaticParams(): { locale: string }[] {
  return SITE_LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e12" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolvePageLocale(params);
  const { t } = scopedTranslation.scopedT(locale);
  const languages: Record<string, string> = {};
  for (const alternate of SITE_LOCALES) {
    languages[htmlLang(alternate)] = `${SITE_URL}/${alternate}`;
  }
  languages["x-default"] = `${SITE_URL}/en-GLOBAL`;
  return {
    metadataBase: new URL(SITE_URL),
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: { canonical: `/${locale}`, languages },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      title: t("meta.title"),
      description: t("meta.description"),
      images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}): Promise<JSX.Element> {
  const locale = await resolvePageLocale(params);
  return (
    <html lang={htmlLang(locale)} suppressHydrationWarning>
      <body className="min-h-dvh overflow-x-clip font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
