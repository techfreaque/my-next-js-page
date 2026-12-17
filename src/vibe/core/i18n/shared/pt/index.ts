import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Erro de validação",
    bad_request: "Solicitação incorreta",
    unauthorized: "Não autorizado",
    forbidden: "Acesso negado",
    not_found: "Não encontrado",
    conflict: "Conflito",
    too_many_requests:
      "Muitas solicitações. Aguarde um momento e tente de novo.",
    external_service_error: "Erro no serviço externo",
    internal_error: "Erro interno",
    unknown_error: "Erro desconhecido",
  },
  errors: {
    invalid_request_data: "Dados da solicitação inválidos",
    invalidLocaleDetail: 'Configuração regional "{{locale}}" inválida',
    invalidRequestDataDetail: "Dados da solicitação inválidos: {{error}}",
    internalDetail: "Erro interno: {{error}}",
  },
};
