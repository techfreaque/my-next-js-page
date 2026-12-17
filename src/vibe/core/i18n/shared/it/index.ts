import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Errore di convalida",
    bad_request: "Cattiva richiesta",
    unauthorized: "Autenticazione richiesta",
    forbidden: "Accesso negato",
    not_found: "Account o sessione non trovati",
    conflict: "Conflitto",
    too_many_requests: "Troppe richieste. Attendi un momento e riprova.",
    external_service_error: "Errore di servizio esterno",
    internal_error: "Errore interno",
    unknown_error: "Errore sconosciuto",
  },
  errors: {
    invalid_request_data: "Dati di richiesta non validi",
    invalidLocaleDetail: 'Invalid locale " {{locale}} "',
    invalidRequestDataDetail: "Dati di richiesta non validi: {{error}}",
    internalDetail: "Errore interno: {{error}}",
  },
};
