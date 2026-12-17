export interface TranslationElement {
  [key: string]: string | number | string[] | TranslationElement;
}

// Utility type to create dot-notation paths for nested objects
type DotPrefix<T extends string> = T extends "" ? "" : `.${T}`;
// oxlint-disable-next-line restricted/restricted-syntax -- DotNotation must accept any object shape
type ExplicitObjectType = object;
export type DotNotation<T> = (
  T extends ExplicitObjectType
    ? {
        [K in Exclude<keyof T, symbol>]: `${K}${DotPrefix<DotNotation<T[K]>>}`;
      }[Exclude<keyof T, symbol>]
    : ""
) extends infer D
  ? Extract<D, string>
  : never;

export type TParams = Record<string, string | number>;
/**
 * Utility type to extract the scoped key type from a scopedT function or scoped translation object
 *
 * For best results, use with the full createScopedTranslation result which includes ScopedTranslationKey:
 * @example
 * import { scopedTranslation } from "@/contact/i18n";
 * type ContactKeys = ExtractScopedKeyType<typeof scopedTranslation>;
 * // ContactKeys = "title" | "description" | "form.label" | "form.fields.name.label" | ...
 *
 * For scopedT functions, use the string type from the scoped translation object's ScopedTranslationKey:
 * @example
 * type ContactKeys = typeof scopedTranslation.ScopedTranslationKey;
 */
export type ExtractScopedKeyType<T> =
  // If T has ScopedTranslationKey property (from createScopedTranslation result), extract it
  T extends { ScopedTranslationKey: infer K extends string }
    ? K
    : // Otherwise return never - use the ScopedTranslationKey property directly instead
      never;
