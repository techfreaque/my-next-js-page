/**
 * Scoped Translation Factory
 * Creates module-specific translation functions that work only within a defined scope
 */

import { z } from "zod";

import { type CountryLanguage, defaultLocale, type Languages } from "./config";
import { getLanguageFromLocale } from "./language-utils";
import {
  navigateTranslationObject,
  type NestedValue,
  processTranslationValue,
} from "./shared-translation-utils";
import type { DotNotation, TParams } from "./static-types";

// this value should never be used at runtime
export type TranslatedKeyType = "createScopedTranslation-key";

/**
 * Creates a scoped translation system for a specific module
 * EN translations are used as the source of truth for type safety
 *
 * @param translationsByLanguage - Object mapping language codes to their translation schemas
 * @returns A simpleT function that works only with the provided translations
 *
 * @example
 * // In src/sms/i18n/index.ts
 * import { createScopedTranslation } from "./scoped-translation";
 * import { translations as enTranslations } from "./en";
 *
 * export const simpleT = createScopedTranslation({
 *   en: enTranslations,
 *   de: () => require("./de").translations,  // lazy - loaded on first DE request
 *   pl: () => require("./pl").translations,  // lazy - loaded on first PL request
 *   fr: () => require("./fr").translations,  // lazy - loaded on first FR request
 * });
 *
 * // Usage:
 * const { t } = simpleT(locale);
 * t("sms.error.invalid_phone_format"); // Type-safe based on EN schema
 */
/**
 * Helper type to extract the scoped translation key type from createScopedTranslation return
 */
export type ExtractScopedTranslationKey<T> = T extends {
  ScopedTranslationKey: infer K;
}
  ? K
  : never;

/**
 * Resolves a translation entry - supports both eager objects and lazy getters.
 * Lazy getters are called once and their result is cached.
 */
type LazyOrEager<T> = T | (() => T);

function isTranslatedKey(value: string): value is TranslatedKeyType {
  return typeof value === "string";
}

export function toTranslatedKey(value: string): TranslatedKeyType {
  return isTranslatedKey(value) ? value : "createScopedTranslation-key";
}

function isLazyGetter<T>(entry: LazyOrEager<T>): entry is () => T {
  return typeof entry === "function";
}

function resolveTranslation<T>(entry: LazyOrEager<T>): T {
  if (isLazyGetter(entry)) {
    return entry();
  }
  return entry;
}

function isTranslationDict<T>(val: T): val is T & Record<string, NestedValue> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

export function createScopedTranslation<
  const TEN,
  const TDE,
  const TPL,
  const TFR,
  const TIT,
  const TES,
  const TSK,
  const THI,
  const TPT,
  const TID,
>(translationsByLanguage: {
  en: TEN;
  de: LazyOrEager<TDE>;
  pl: LazyOrEager<TPL>;
  fr: LazyOrEager<TFR>;
  it?: LazyOrEager<TIT>;
  es?: LazyOrEager<TES>;
  sk?: LazyOrEager<TSK>;
  hi?: LazyOrEager<THI>;
  pt?: LazyOrEager<TPT>;
  id?: LazyOrEager<TID>;
}): {
  readonly ScopedTranslationKey: DotNotation<TEN>;
  readonly scopedT: (locale: CountryLanguage) => {
    t: (key: DotNotation<TEN>, params?: TParams) => TranslatedKeyType;
  };
  /**
   * Schema for a field that holds a scoped translation key.
   * Use when the value is a key string (e.g. "response.totalLeads") that the
   * frontend/widget will pass to t() to get the translated display string.
   */
  readonly translationKeySchema: () => z.ZodType<DotNotation<TEN>>;
} {
  // Cache resolved translations per language to avoid repeated getter calls
  const resolvedCache = new Map<string, Record<string, NestedValue>>();

  function getTranslations(language: Languages): Record<string, NestedValue> {
    const cached = resolvedCache.get(language);
    if (cached) {
      return cached;
    }

    const raw = resolveTranslation(translationsByLanguage[language]);
    // A scope without this language (e.g. no `fr` yet) resolves to an empty
    // object so `t()` falls back to English instead of crashing.
    const resolved: Record<string, NestedValue> = isTranslationDict(raw)
      ? raw
      : {};
    // In the browser a language that is not loaded yet resolves to `{}` until a
    // client-side switch loads it (client-language-switch.ts): never cache the
    // empty placeholder, or the scope would stay English after the switch.
    if (Object.keys(resolved).length > 0) {
      resolvedCache.set(language, resolved);
    }
    return resolved;
  }

  return {
    ScopedTranslationKey: z
      .custom<DotNotation<TEN>>(() => true)
      .parse(undefined),
    translationKeySchema: () =>
      z.custom<z.ZodType<DotNotation<TEN>>>(() => true).parse(z.string()),

    scopedT: function simpleT(locale: CountryLanguage): {
      t: (key: DotNotation<TEN>, params?: TParams) => TranslatedKeyType;
    } {
      return {
        t: (key: DotNotation<TEN>, params?: TParams): TranslatedKeyType => {
          // Extract language from locale with safety check
          if (!locale || typeof locale !== "string") {
            return toTranslatedKey(key); // Return the key as fallback
          }
          if (!key || typeof key !== "string") {
            return toTranslatedKey(key); // Return the key as fallback
          }

          const language = getLanguageFromLocale(locale);
          const defaultLanguage = getLanguageFromLocale(defaultLocale);

          // Get translations for the requested language (resolves lazy getters on first access)
          const languageTranslations = getTranslations(language);
          const fallbackTranslations = getTranslations(defaultLanguage);

          // Navigate through the translation object using shared logic
          const keyStr: string = key;
          const keys = keyStr.split(".");
          let value = navigateTranslationObject(languageTranslations, keys);

          // Try fallback language if value not found
          if (value === undefined && language !== defaultLanguage) {
            value = navigateTranslationObject(fallbackTranslations, keys);
          }

          // Process the translation value using shared logic (handles parameter replacement)
          return toTranslatedKey(processTranslationValue(value, key, params));
        },
      };
    },
  };
}
