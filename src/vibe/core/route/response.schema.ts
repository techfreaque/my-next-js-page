import { z } from "zod";

import type { TranslatedKeyType } from "../i18n/core/scoped-translation";
import type { VibeTranslationKey } from "../i18n/shared";

// Display-ready messages cross process and storage boundaries as plain text.
export const translatedMessageSchema = z.custom<TranslatedKeyType>(
  (value) => typeof value === "string",
);

/**
 * Create a standardized error response.
 *
 * Interpolation belongs in the `t()` call, not here: `t(key, params)` already
 * substitutes `{{param}}` placeholders, so a response carries finished text.
 *
 * ```ts
 * return fail({ message: t("errors.notFound"), errorType: ErrorResponseTypes.NOT_FOUND });
 * ```
 */
export function fail({
  message,
  errorType,
  cause,
  retryAfterSeconds,
}: {
  message: TranslatedKeyType;
  errorType: ErrorResponseTypesElements[keyof ErrorResponseTypesElements];
  cause?: ErrorResponseType;
  /** Seconds until a rate-limited caller may try again. */
  retryAfterSeconds?: number;
}): ErrorResponseType {
  return {
    success: false,
    message,
    errorType,
    cause,
    ...(retryAfterSeconds === undefined ? {} : { retryAfterSeconds }),
  };
}

export function success<TResponse>(data: TResponse): ResponseType<TResponse> {
  return { success: true, data };
}

export type ResponseType<
  TResponseData,
  TKey extends TranslatedKeyType = TranslatedKeyType,
> = SuccessResponseType<TResponseData> | ErrorResponseType<TKey>;

/** A handler result that is already a finished HTTP response (e.g. a stream). */
export interface StreamingResponse {
  isStreamingResponse: true;
  response: Response;
}

export type HandlerResponse<T> = ResponseType<T> | StreamingResponse;

export function createStreamingResponse(response: Response): StreamingResponse {
  return { isStreamingResponse: true, response };
}

export function isStreamingResponse<T>(
  value: HandlerResponse<T>,
): value is StreamingResponse {
  return "isStreamingResponse" in value && value.isStreamingResponse;
}

export interface ErrorResponseType<
  TKey extends TranslatedKeyType = TranslatedKeyType,
> {
  success: false;
  message: TKey;
  errorType: ErrorResponseTypesElements[keyof ErrorResponseTypesElements];
  cause?: ErrorResponseType;
  retryAfterSeconds?: number;
}

export interface SuccessResponseType<TResponseData> {
  success: true;
  data: TResponseData;
  message?: never;
  errorType?: never;
  cause?: never;
}

type ErrorTypes =
  | "VALIDATION_ERROR"
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "TOO_MANY_REQUESTS"
  | "EXTERNAL_SERVICE_ERROR"
  | "INTERNAL_ERROR"
  | "UNKNOWN_ERROR";

export type ErrorResponseTypesElements = {
  [errorType in ErrorTypes]: {
    errorKey: VibeTranslationKey;
    errorCode: number;
  };
};

export const ErrorResponseTypes: ErrorResponseTypesElements = {
  VALIDATION_ERROR: { errorKey: "errorTypes.validation_error", errorCode: 400 },
  BAD_REQUEST: { errorKey: "errorTypes.bad_request", errorCode: 400 },
  UNAUTHORIZED: { errorKey: "errorTypes.unauthorized", errorCode: 401 },
  FORBIDDEN: { errorKey: "errorTypes.forbidden", errorCode: 403 },
  NOT_FOUND: { errorKey: "errorTypes.not_found", errorCode: 404 },
  CONFLICT: { errorKey: "errorTypes.conflict", errorCode: 409 },
  TOO_MANY_REQUESTS: {
    errorKey: "errorTypes.too_many_requests",
    errorCode: 429,
  },
  EXTERNAL_SERVICE_ERROR: {
    errorKey: "errorTypes.external_service_error",
    errorCode: 502,
  },
  INTERNAL_ERROR: { errorKey: "errorTypes.internal_error", errorCode: 500 },
  UNKNOWN_ERROR: { errorKey: "errorTypes.unknown_error", errorCode: 500 },
};
