// ----------------
// TYPES

import { z } from "zod";

import {
  countryFlag,
  ISO_COUNTRY_CODES,
  languageConfig,
  languageDefaults,
} from "..";
import { countryOptions } from "./regions";

// ----------------
export type Countries = keyof typeof languageConfig.countries;
export type IsoCountryCode = (typeof ISO_COUNTRY_CODES)[number];
export type Currencies = keyof typeof languageConfig.currencies;
export type Languages =
  (typeof languageConfig.languages)[keyof typeof languageConfig.languages];
export type CountryLanguage = `${Languages}-${Countries}`;

export { countryFlag, ISO_COUNTRY_CODES };

export interface CountryInfo {
  code: Countries;
  name: string;
  language: Languages;
  langName: string;
  languages: readonly Languages[];
  flag: string;
  currency: Currencies;
  symbol: string;
  timezone: string;
}

// Enum-like objects to replace the enums

export const Countries = languageConfig.countries;
export const CountriesArr = languageConfig.countriesArr;

export const Currencies = languageConfig.currencies;
export const CurrenciesArr = languageConfig.currenciesArr;

export const Languages = languageConfig.languages;
export const LanguagesArr = languageConfig.languagesArr;

/**
 * Countries Options for select fields
 * Maps country codes to translation keys for UI display
 */
export const CountriesOptions = [...countryOptions];

/**
 * Languages Options for select fields
 * Maps language codes to translation keys for UI display
 */
export const LanguagesOptions = [
  { value: Languages.EN, label: "languages.en" as const },
  { value: Languages.DE, label: "languages.de" as const },
  { value: Languages.PL, label: "languages.pl" as const },
  { value: Languages.FR, label: "languages.fr" as const },
  { value: Languages.IT, label: "languages.it" as const },
  { value: Languages.ES, label: "languages.es" as const },
  { value: Languages.SK, label: "languages.sk" as const },
  { value: Languages.HI, label: "languages.hi" as const },
  { value: Languages.PT, label: "languages.pt" as const },
  { value: Languages.ID, label: "languages.id" as const },
];

// Create a proper enum-like object for CountryLanguageValues that works with z.enum()
const countryLanguageList: CountryLanguage[] = [];
for (const language of languageConfig.languagesArr) {
  for (const country of languageConfig.countriesArr) {
    countryLanguageList.push(`${language}-${country}`);
  }
}
const countryLanguageTuple: [CountryLanguage, ...CountryLanguage[]] = [
  countryLanguageList[0] ??
    `${languageDefaults.language}-${languageDefaults.country}`,
  ...countryLanguageList.slice(1),
];
export const CountryLanguageValues = z.enum(countryLanguageTuple).enum;

// Other useful exports
export const currencyByCountry = languageConfig.mappings.currencyByCountry;
export const defaultLocaleConfig = languageDefaults;
export const defaultLocale: CountryLanguage = `${languageDefaults.language}-${languageDefaults.country}`;
export const globalCountryInfo: CountryInfo = languageConfig.countryInfo.GLOBAL;
/**
 * Countries with dedicated regional routing/currency/timezone metadata
 * (`countryInfo`). Routing, middleware negotiation and regional defaults read
 * this set so adding ISO countries never creates new locale routes.
 */
export const availableCountries: readonly CountryInfo[] =
  languageConfig.configuredCountries;

const configuredCountryCodes = new Set<Countries>(
  availableCountries.map((country) => country.code),
);

/** True when `country` has its own regional `countryInfo` entry (and route). */
export function hasCountryInfo(country: Countries): boolean {
  return configuredCountryCodes.has(country);
}

const fallbackCountryInfoCache = new Map<Countries, CountryInfo>();
let fallbackRegionNames: Intl.DisplayNames | null = null;

function fallbackRegionDisplayName(country: Countries): string {
  fallbackRegionNames ??= new Intl.DisplayNames(globalCountryInfo.language, {
    type: "region",
  });
  return fallbackRegionNames.of(country) ?? country;
}

/**
 * Metadata for any country in `CountriesArr` (full ISO 3166-1 alpha-2 + XK + GLOBAL).
 *
 * Countries with their own `countryInfo` return that entry directly.
 * Countries without `countryInfo` (e.g. VN, JP, XK) inherit the GLOBAL defaults:
 * - currency: USD (`$`)
 * - timezone: `UTC`
 * - language / languages: `en` / all supported languages
 * - flag: regional indicator emoji derived from the ISO code
 * - name: `Intl.DisplayNames` region name (UI display always formats in the viewer's locale)
 * - number/date formatting: BCP-47 tag via `toIntlLocale` (`Intl.NumberFormat` / `Intl.DateTimeFormat`)
 */
export function getCountryInfo(country: Countries): CountryInfo {
  const configured = languageConfig.countryInfo[country];
  if (configured) {
    return configured;
  }
  const cached = fallbackCountryInfoCache.get(country);
  if (cached) {
    return cached;
  }
  const info: CountryInfo = {
    code: country,
    name: fallbackRegionDisplayName(country),
    flag: countryFlag(country),
    language: globalCountryInfo.language,
    languages: globalCountryInfo.languages,
    langName: globalCountryInfo.langName,
    currency: globalCountryInfo.currency,
    symbol: globalCountryInfo.symbol,
    timezone: globalCountryInfo.timezone,
  };
  fallbackCountryInfoCache.set(country, info);
  return info;
}

/** Every world country (249 ISO 3166-1 alpha-2 + XK + GLOBAL) with resolved metadata. */
export const allCountries: readonly CountryInfo[] =
  CountriesArr.map(getCountryInfo);

export interface LanguageConfig {
  debug: boolean;
  countries: {
    [key: string]: string;
  };
  countriesArr: readonly string[];
  currencies: {
    [key: string]: string;
  };
  currenciesArr: readonly string[];
  languages: {
    [key: string]: string;
  };
  languagesArr: readonly string[];
  mappings: {
    currencyByCountry: {
      [key: string]: string;
    };
    languageByCountry: {
      [key: string]: string;
    };
  };
  configuredCountries: readonly {
    code: string;
    name: string;
    language: string;
    langName: string;
    flag: string;
    currency: string;
    symbol: string;
    timezone: string;
  }[];
  countryInfo: {
    [key: string]:
      | {
          code: string;
          name: string;
          language: string;
          langName: string;
          flag: string;
          currency: string;
          symbol: string;
          timezone: string;
        }
      | undefined;
  };
}

export interface LanguageDefaults {
  country: string;
  currency: string;
  language: string;
}
