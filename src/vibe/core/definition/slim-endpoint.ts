/**
 * Slim endpoint definitions.
 *
 * The full next-vibe `createEndpoint()` turns one definition into a web page,
 * CLI command, MCP tool and AI tool through unified-ui field widgets. That
 * machinery needs the whole framework (users, permissions, database). This
 * slim fork keeps the contract that matters for a small site: one definition
 * per endpoint with its path, method, Zod schemas, translated title and
 * description, all 9 error types, success type, tags and examples. The route
 * handler (`slim-handler.ts`) and the client (`slim-client.ts`) both read it.
 */

import type { z } from "zod";

import type { CountryLanguage } from "../i18n/core/config";
import type { TranslatedKeyType } from "../i18n/core/scoped-translation";
import type { TParams } from "../i18n/core/static-types";
import type { EndpointErrorTypes, Methods } from "./enums";

export interface ScopedTranslationLike<TKey extends string> {
  readonly ScopedTranslationKey: TKey;
  readonly scopedT: (locale: CountryLanguage) => {
    t: (key: TKey, params?: TParams) => TranslatedKeyType;
  };
}

interface TitledEntry<TKey extends string> {
  title: TKey;
  description: TKey;
}

export interface SlimEndpoint<
  TKey extends string,
  TRequest extends z.ZodType,
  TResponse extends z.ZodType,
> {
  scopedTranslation: ScopedTranslationLike<TKey>;
  method: Methods;
  /** URL path below `/api/[locale]/`, one entry per segment. */
  path: readonly string[];
  title: TKey;
  description: TKey;
  tags: readonly TKey[];
  /** Validates the request body (POST/PUT/PATCH) or query (GET/DELETE). */
  requestSchema: TRequest;
  /** Shape of `data` in a success response. Streams describe their chunks. */
  responseSchema: TResponse;
  /** Streaming endpoints answer with a text stream instead of JSON. */
  streaming?: boolean;
  errorTypes: Record<EndpointErrorTypes, TitledEntry<TKey>>;
  successTypes: TitledEntry<TKey>;
  examples: {
    requests: { default: z.input<TRequest> } & Record<
      string,
      z.input<TRequest>
    >;
    responses: { default: z.output<TResponse> } & Record<
      string,
      z.output<TResponse>
    >;
  };
}

export type SlimRequestInput<T> =
  T extends SlimEndpoint<string, infer TRequest, z.ZodType>
    ? z.input<TRequest>
    : never;
export type SlimRequestOutput<T> =
  T extends SlimEndpoint<string, infer TRequest, z.ZodType>
    ? z.output<TRequest>
    : never;
export type SlimResponseOutput<T> =
  T extends SlimEndpoint<string, z.ZodType, infer TResponse>
    ? z.output<TResponse>
    : never;

/**
 * Identity at runtime; pins the translation keys of every title, description,
 * tag and error entry to the module's own i18n scope at compile time.
 */
export function createSlimEndpoint<
  TKey extends string,
  TRequest extends z.ZodType,
  TResponse extends z.ZodType,
>(
  config: SlimEndpoint<NoInfer<TKey>, TRequest, TResponse> & {
    scopedTranslation: ScopedTranslationLike<TKey>;
  },
): SlimEndpoint<TKey, TRequest, TResponse> {
  return config;
}

/** URL of an endpoint for a locale, e.g. `/api/en-GLOBAL/site/chat`. */
export function endpointUrl(
  endpoint: { path: readonly string[] },
  locale: string,
): string {
  return `/api/${locale}/${endpoint.path.join("/")}`;
}
