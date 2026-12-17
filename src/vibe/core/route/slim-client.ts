/**
 * Browser side of a slim endpoint: the one place that talks HTTP to our own
 * API, so components never call `fetch()` themselves.
 */

import { z } from "zod";

import type { Methods } from "../definition/enums";
import { endpointUrl } from "../definition/slim-endpoint";
import type { CountryLanguage } from "../i18n/core/config";
import { scopedTranslation as sharedTranslation } from "../i18n/shared";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
  translatedMessageSchema,
} from "./response.schema";

const errorBodySchema = z.object({ message: translatedMessageSchema });

const errorTypeByCode = new Map(
  Object.values(ErrorResponseTypes).map((type) => [type.errorCode, type]),
);

async function readError(
  response: Response,
  locale: CountryLanguage,
): Promise<ErrorResponseType> {
  const fallbackType =
    errorTypeByCode.get(response.status) ?? ErrorResponseTypes.UNKNOWN_ERROR;
  const { t } = sharedTranslation.scopedT(locale);
  try {
    const body = errorBodySchema.safeParse(await response.json());
    const message = body.success ? body.data.message : undefined;
    const retryAfter = Number(response.headers.get("Retry-After"));
    return fail({
      message: message ?? t(fallbackType.errorKey),
      errorType: fallbackType,
      ...(Number.isFinite(retryAfter) && retryAfter > 0
        ? { retryAfterSeconds: retryAfter }
        : {}),
    });
  } catch {
    return fail({ message: t(fallbackType.errorKey), errorType: fallbackType });
  }
}

/**
 * Opens a streaming endpoint. Resolves with the body stream on success, or a
 * translated error (validation, rate limit, upstream down, network).
 */
export async function openSlimStream<TRequest extends z.ZodType>(params: {
  /**
   * The endpoint's transport contract. Pass the i18n-free parts (method, path,
   * request schema) so the full definition and its dictionaries stay on the
   * server.
   */
  endpoint: {
    method: Methods;
    path: readonly string[];
    requestSchema: TRequest;
  };
  locale: CountryLanguage;
  data: z.input<TRequest>;
  signal?: AbortSignal;
}): Promise<ResponseType<ReadableStream<Uint8Array>>> {
  const { endpoint, locale, data, signal } = params;
  let response: Response;
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch -- the slim client is the transport for own endpoints
    response = await fetch(endpointUrl(endpoint, locale), {
      method: endpoint.method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal,
    });
  } catch {
    const { t } = sharedTranslation.scopedT(locale);
    return fail({
      message: t("errorTypes.external_service_error"),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
  if (!response.ok || !response.body) {
    return readError(response, locale);
  }
  return success(response.body);
}
