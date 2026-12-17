import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  errorTypes: {
    validation_error: "Kesalahan validasi",
    bad_request: "Permintaan tidak valid",
    unauthorized: "Autentikasi diperlukan",
    forbidden: "Akses ditolak",
    not_found: "Tidak ditemukan",
    conflict: "Konflik",
    too_many_requests:
      "Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.",
    external_service_error: "Gangguan layanan eksternal",
    internal_error: "Kesalahan internal",
    unknown_error: "Kesalahan tak dikenal",
  },
  errors: {
    invalid_request_data: "Data permintaan tidak valid",
    invalidLocaleDetail: 'Kode bahasa dan wilayah "{{locale}}" tidak valid',
    invalidRequestDataDetail: "Data permintaan tidak valid: {{error}}",
    internalDetail: "Kesalahan internal: {{error}}",
  },
};
