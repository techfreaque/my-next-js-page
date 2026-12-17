import { notFound } from "next-vibe/ui/lib/not-found";

import { isSiteLocale, type SiteLocale } from "./locales";

/** Resolves the `[locale]` segment; unknown locales are a 404. */
export async function resolvePageLocale(
  params: Promise<{ locale: string }>,
): Promise<SiteLocale> {
  const { locale } = await params;
  if (!isSiteLocale(locale)) {
    notFound();
  }
  return locale;
}
