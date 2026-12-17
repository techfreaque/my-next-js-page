import type { CountryLanguage } from "next-vibe/core/i18n/core/config";

/**
 * Locales this site ships, in the order the language menu lists them. Each
 * uses next-vibe's canonical SEO locale for its language.
 */
export const SITE_LOCALES = [
  "en-GLOBAL",
  "de-DE",
  "pl-PL",
  "fr-FR",
  "es-ES",
  "it-IT",
] as const satisfies readonly CountryLanguage[];

export type SiteLocale = (typeof SITE_LOCALES)[number];

export const DEFAULT_SITE_LOCALE: SiteLocale = "en-GLOBAL";

/** Native names: a visitor looks for their own language in its own script. */
export const SITE_LOCALE_NAMES: Record<SiteLocale, string> = {
  "en-GLOBAL": "English",
  "de-DE": "Deutsch",
  "pl-PL": "Polski",
  "fr-FR": "Français",
  "es-ES": "Español",
  "it-IT": "Italiano",
};

const siteLocaleSet: ReadonlySet<string> = new Set(SITE_LOCALES);

export function isSiteLocale(value: string): value is SiteLocale {
  return siteLocaleSet.has(value);
}

/** Picks the best site locale from an Accept-Language header. */
export function negotiateSiteLocale(acceptLanguage: string | null): SiteLocale {
  const wanted = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return {
        language: tag.toLowerCase().split("-")[0] ?? "",
        q: q ? Number(q.trim().slice(2)) : 1,
      };
    })
    .filter((entry) => entry.language && Number.isFinite(entry.q))
    .toSorted((a, b) => b.q - a.q);
  for (const { language } of wanted) {
    const match = SITE_LOCALES.find((locale) =>
      locale.startsWith(`${language}-`),
    );
    if (match) {
      return match;
    }
  }
  return DEFAULT_SITE_LOCALE;
}
