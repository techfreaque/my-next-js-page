import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Error de validación",
    bad_request: "Mala solicitud",
    unauthorized: "Se requiere autenticación",
    forbidden: "Acceso denegado",
    not_found: "Cuenta o sesión no encontradas",
    conflict: "Conflicto",
    too_many_requests:
      "Demasiadas solicitudes. Espera un momento y vuelve a intentarlo.",
    external_service_error: "Error de servicio externo",
    internal_error: "Error interno",
    unknown_error: "Error desconocido",
  },
  errors: {
    invalid_request_data: "Datos de solicitud inválidos",
    invalidLocaleDetail: 'Inválido locale "{{locale}}"',
    invalidRequestDataDetail: "Datos de solicitud inválidos: {{error}}",
    internalDetail: "Error interno: {{error}}",
  },
};
