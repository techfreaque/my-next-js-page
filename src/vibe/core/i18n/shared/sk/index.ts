import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Chyba overenia údajov",
    bad_request: "Chybná požiadavka",
    unauthorized: "Vyžaduje sa prihlásenie",
    forbidden: "Prístup zamietnutý",
    not_found: "Nenašlo sa",
    conflict: "Konflikt",
    too_many_requests:
      "Príliš veľa požiadaviek. Chvíľu počkaj a skús to znova.",
    external_service_error: "Chyba externej služby",
    internal_error: "Interná chyba",
    unknown_error: "Neznáma chyba",
  },
  errors: {
    invalid_request_data: "Neplatné údaje požiadavky",
    invalidLocaleDetail: "Neplatný kód jazyka a regiónu „{{locale}}“",
    invalidRequestDataDetail: "Neplatné údaje požiadavky: {{error}}",
    internalDetail: "Interná chyba: {{error}}",
  },
};
