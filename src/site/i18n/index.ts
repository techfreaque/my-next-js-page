import { createScopedTranslation } from "next-vibe/core/i18n/core/scoped-translation";

import { translations as deTranslations } from "./de";
import { translations as enTranslations } from "./en";
import { translations as esTranslations } from "./es";
import { translations as frTranslations } from "./fr";
import { translations as itTranslations } from "./it";
import { translations as plTranslations } from "./pl";

// Eager on purpose: pages render on the server, and client components receive
// finished strings as props, so no dictionary ships to the browser.
export const scopedTranslation = createScopedTranslation({
  en: enTranslations,
  de: deTranslations,
  pl: plTranslations,
  fr: frTranslations,
  it: itTranslations,
  es: esTranslations,
});

export type SiteTranslationKey =
  (typeof scopedTranslation)["ScopedTranslationKey"];

export type SiteT = ReturnType<typeof scopedTranslation.scopedT>["t"];
