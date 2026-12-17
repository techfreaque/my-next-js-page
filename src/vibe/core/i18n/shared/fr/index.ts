import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Erreur de validation",
    bad_request: "Requête incorrecte",
    unauthorized: "Non autorisé",
    forbidden: "Accès interdit",
    not_found: "Introuvable",
    conflict: "Conflit",
    too_many_requests:
      "Trop de requêtes. Patientez un instant, puis réessayez.",
    external_service_error: "Erreur d'un service externe",
    internal_error: "Erreur interne",
    unknown_error: "Erreur inconnue",
  },
  errors: {
    invalid_request_data: "Données de requête invalides",
    invalidLocaleDetail: "Langue invalide « {{locale}} »",
    invalidRequestDataDetail: "Données de requête invalides : {{error}}",
    internalDetail: "Erreur interne : {{error}}",
  },
};
