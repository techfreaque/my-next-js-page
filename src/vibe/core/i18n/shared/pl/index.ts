import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Błąd walidacji",
    bad_request: "Nieprawidłowe żądanie",
    unauthorized: "Nieautoryzowany",
    forbidden: "Zabronione",
    not_found: "Nie znaleziono",
    conflict: "Konflikt",
    too_many_requests: "Zbyt wiele żądań. Odczekaj chwilę i spróbuj ponownie.",
    external_service_error: "Błąd usługi zewnętrznej",
    internal_error: "Błąd wewnętrzny",
    unknown_error: "Nieznany błąd",
  },
  errors: {
    invalid_request_data: "Nieprawidłowe dane żądania",
    invalidLocaleDetail: 'Nieprawidłowy locale "{{locale}}"',
    invalidRequestDataDetail: "Nieprawidłowe dane żądania: {{error}}",
    internalDetail: "Błąd wewnętrzny: {{error}}",
  },
};
