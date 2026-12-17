/**
 * Shared Translation Utilities
 * Core logic for navigating translation objects and processing values
 * Used by both global and scoped translation systems
 */

import { translationsKeyMode } from "@/env/debug";

import type { TParams, TranslationElement } from "./static-types";

/**
 * Nested translation value type supporting deep nesting
 */
export type NestedValue =
  | string
  | number
  | string[]
  | { readonly [key: string]: NestedValue };

/**
 * Navigate through a translation object using an array of keys
 * This is the core navigation logic shared between global and scoped translations
 */
export function navigateTranslationObject(
  startValue: TranslationElement | Record<string, NestedValue>,
  keys: string[],
): NestedValue | undefined {
  let value: NestedValue | undefined = startValue;

  for (const k of keys) {
    if (value === undefined || value === null) {
      break;
    }

    // Handle array access
    if (Array.isArray(value)) {
      const index = Number(k);
      if (!Number.isNaN(index) && index >= 0 && index < value.length) {
        value = value[index];
      } else {
        value = undefined;
        break;
      }
    }
    // Handle object access
    else if (typeof value === "object" && k in value) {
      value = value[k];
    } else {
      value = undefined;
      break;
    }
  }

  return value;
}

/**
 * Process translation value and handle parameters
 * Shared logic for parameter replacement in translation strings
 */
export function processTranslationValue(
  value: TranslationElement | NestedValue | undefined,
  key: string,
  params?: TParams,
): string {
  // If value is undefined, return the key as fallback
  if (value === undefined || value === null) {
    return `${key}${params ? ` (${JSON.stringify(params)})` : ""}`;
  }

  // If value is a string, process parameters
  if (typeof value === "string") {
    let translationValue: string = value;
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        // The replacement is a FUNCTION, not a string. A string replacement
        // interprets `$&`, `$1`, `` $` `` etc. as patterns, so an interpolated
        // value containing them is silently corrupted - and interpolated values
        // are now overwhelmingly raw error text, which routinely carries `$`
        // (shell vars, regex sources, prices). A function replacement is passed
        // through verbatim.
        const replacement = String(paramValue);
        translationValue = translationValue.replaceAll(
          new RegExp(`{{${paramKey}}}`, "g"),
          () => replacement,
        );
      });
    }

    // Handle translation key mode for debugging
    if (translationsKeyMode) {
      // Return URLs (remote and local) as-is
      if (
        translationValue.startsWith("http://") ||
        translationValue.startsWith("/") ||
        translationValue.startsWith("https://")
      ) {
        return translationValue;
      }

      return params ? `${key} (${Object.keys(params).join(", ")})` : key;
    }
    return translationValue;
  }

  // Handle non-string values - return the key as fallback
  return key;
}
