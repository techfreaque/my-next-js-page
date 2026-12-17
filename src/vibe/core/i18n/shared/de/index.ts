import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Validierungsfehler",
    bad_request: "Ungültige Anfrage",
    unauthorized: "Nicht autorisiert",
    forbidden: "Verboten",
    not_found: "Nicht gefunden",
    conflict: "Konflikt",
    too_many_requests: "Zu viele Anfragen. Warte kurz und versuche es erneut.",
    external_service_error: "Fehler eines externen Dienstes",
    internal_error: "Interner Fehler",
    unknown_error: "Unbekannter Fehler",
  },
  errors: {
    invalid_request_data: "Ungültige Anfragedaten",
    invalidLocaleDetail: 'Ungültiges Locale "{{locale}}"',
    invalidRequestDataDetail: "Ungültige Anfragedaten: {{error}}",
    internalDetail: "Interner Fehler: {{error}}",
  },
};
