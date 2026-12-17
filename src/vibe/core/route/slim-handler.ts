/**
 * Next.js route handler for a slim endpoint definition. The route file
 * exports it under the definition's method: `export const POST = ...`.
 *
 * Validates the locale segment and the request against the definition's Zod
 * schema, hands the handler a `t` bound to the endpoint's i18n scope, and turns
 * the `ResponseType` (or a streaming response) into an HTTP response. Handlers
 * never throw: they return `success(data)` or `fail({ message, errorType })`.
 */

import type { z } from "zod";

import type { SlimEndpoint } from "../definition/slim-endpoint";
import { Methods } from "../definition/enums";
import {
  type CountryLanguage,
  CountryLanguageValues,
} from "../i18n/core/config";
import type { TranslatedKeyType } from "../i18n/core/scoped-translation";
import type { TParams } from "../i18n/core/static-types";
import type { JsonValue } from "../utils/json";
import { scopedTranslation as sharedTranslation } from "../i18n/shared";
import {
  ErrorResponseTypes,
  type ErrorResponseType,
  fail,
  type HandlerResponse,
  isStreamingResponse,
} from "./response.schema";

/** Request bodies above this size are refused before parsing. */
export const MAX_REQUEST_BODY_BYTES = 64 * 1024;

const countryLanguages: ReadonlySet<string> = new Set(
  Object.values(CountryLanguageValues),
);

export function isCountryLanguage(value: string): value is CountryLanguage {
  return countryLanguages.has(value);
}

export interface SlimHandlerProps<TKey extends string, TRequest> {
  data: TRequest;
  locale: CountryLanguage;
  t: (key: TKey, params?: TParams) => TranslatedKeyType;
  request: Request;
  /** Address of the caller as seen by the reverse proxy closest to us. */
  clientIp: string;
}

interface RouteContext {
  params: Promise<{ locale: string }>;
}
type RouteHandler = (
  request: Request,
  context: RouteContext,
) => Promise<Response>;

/**
 * Caddy appends the peer address to X-Forwarded-For, so the right-most entry is
 * the one a client cannot forge. Without a proxy header we fall back to a
 * shared bucket, which only makes limits stricter.
 */
export function clientIpFrom(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const last = forwarded?.split(",").at(-1)?.trim();
  return last || request.headers.get("x-real-ip") || "unknown";
}

export function errorJson(error: ErrorResponseType): Response {
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
  };
  if (error.retryAfterSeconds !== undefined) {
    headers["Retry-After"] = String(error.retryAfterSeconds);
  }
  return Response.json(error, { status: error.errorType.errorCode, headers });
}

async function readInput(
  request: Request,
  method: Methods,
): Promise<{ ok: true; value: JsonValue } | { ok: false }> {
  if (method === Methods.GET || method === Methods.DELETE) {
    return {
      ok: true,
      value: Object.fromEntries(new URL(request.url).searchParams),
    };
  }
  const text = await request.text();
  if (text.length > MAX_REQUEST_BODY_BYTES) {
    return { ok: false };
  }
  try {
    const value: JsonValue = text ? JSON.parse(text) : {};
    return { ok: true, value };
  } catch {
    return { ok: false };
  }
}

export function slimEndpointHandler<
  TKey extends string,
  TRequest extends z.ZodType,
  TResponse extends z.ZodType,
>(
  endpoint: SlimEndpoint<TKey, TRequest, TResponse>,
  handler: (
    props: SlimHandlerProps<TKey, z.output<TRequest>>,
  ) => Promise<HandlerResponse<z.output<TResponse>>>,
): RouteHandler {
  return async (request, context) => {
    const { locale: rawLocale } = await context.params;
    if (!isCountryLanguage(rawLocale)) {
      const { t } = sharedTranslation.scopedT("en-GLOBAL");
      return errorJson(
        fail({
          message: t("errors.invalidLocaleDetail", { locale: rawLocale }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        }),
      );
    }
    const locale = rawLocale;
    const shared = sharedTranslation.scopedT(locale).t;

    const input = await readInput(request, endpoint.method);
    if (!input.ok) {
      return errorJson(
        fail({
          message: shared("errors.invalid_request_data"),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        }),
      );
    }
    const parsed = endpoint.requestSchema.safeParse(input.value);
    if (!parsed.success) {
      return errorJson(
        fail({
          message: shared("errors.invalidRequestDataDetail", {
            error: parsed.error.issues
              .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
              .join("; "),
          }),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        }),
      );
    }

    const result = await handler({
      data: parsed.data,
      locale,
      t: endpoint.scopedTranslation.scopedT(locale).t,
      request,
      clientIp: clientIpFrom(request),
    });

    if (isStreamingResponse(result)) {
      return result.response;
    }
    if (!result.success) {
      return errorJson(result);
    }
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  };
}
