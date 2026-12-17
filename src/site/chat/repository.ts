import { z } from "zod";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  createStreamingResponse,
  ErrorResponseTypes,
  fail,
  type HandlerResponse,
} from "next-vibe/core/route/response.schema";
import { serverLog } from "next-vibe/logger/server-log";

import type { SiteT } from "../i18n";
import type { ChatMessage, ChatRequestOutput } from "./schema";
import { readChatEnv } from "./env";
import { takeChatSlot } from "./rate-limit";
import { buildSystemPrompt } from "./system-prompt";

/** Hard cap on answer length per request; keeps each answer cheap. */
export const MAX_ANSWER_TOKENS = 700;
/** Turns kept from the visitor's history. Older ones are dropped. */
const HISTORY_TURNS = 12;

const encoder = new TextEncoder();

/**
 * Turns the OpenAI-compatible SSE stream from unbottled.ai into plain text
 * chunks, so the browser only has to append what arrives.
 */
function sseToText(
  upstream: ReadableStream<Uint8Array>,
  onDone: () => void,
): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const reader = upstream.getReader();
  let buffer = "";
  let finished = false;

  const finish = (): void => {
    if (!finished) {
      finished = true;
      onDone();
    }
  };

  return new ReadableStream<Uint8Array>({
    async pull(controller): Promise<void> {
      try {
        const { done, value } = await reader.read();
        if (done) {
          finish();
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const payload = line.trim();
          if (!payload.startsWith("data:")) {
            continue;
          }
          const data = payload.slice(5).trim();
          if (data === "[DONE]") {
            continue;
          }
          const text = deltaText(data);
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
      } catch (error) {
        serverLog.error("chat.upstream_stream_broke", {
          message: error instanceof Error ? error.message : String(error),
        });
        finish();
        controller.close();
      }
    },
    async cancel(): Promise<void> {
      finish();
      await reader.cancel();
    },
  });
}

const sseChunkSchema = z.object({
  choices: z
    .array(
      z.object({
        delta: z.object({ content: z.string().nullish() }).optional(),
      }),
    )
    .optional(),
});

function deltaText(json: string): string {
  try {
    const chunk = sseChunkSchema.safeParse(JSON.parse(json));
    return chunk.success ? (chunk.data.choices?.[0]?.delta?.content ?? "") : "";
  } catch {
    return "";
  }
}

function upstreamMessages(
  messages: readonly ChatMessage[],
  locale: CountryLanguage,
): { role: "system" | "user" | "assistant"; content: string }[] {
  return [
    { role: "system", content: buildSystemPrompt(locale) },
    ...messages.slice(-HISTORY_TURNS),
  ];
}

export async function streamChatAnswer(params: {
  data: ChatRequestOutput;
  locale: CountryLanguage;
  t: SiteT;
  clientIp: string;
  signal: AbortSignal;
}): Promise<HandlerResponse<string>> {
  const { data, locale, t, clientIp, signal } = params;
  const env = readChatEnv();

  if (!env.UNBOTTLED_API_KEY) {
    return fail({
      message: t("chat.errors.offline"),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }

  const slot = takeChatSlot(clientIp);
  if (!slot.allowed) {
    return fail({
      message:
        slot.scope === "site"
          ? t("chat.errors.busy")
          : t("chat.errors.rateLimited"),
      errorType: ErrorResponseTypes.TOO_MANY_REQUESTS,
      retryAfterSeconds: slot.retryAfterSeconds,
    });
  }

  let upstream: Response;
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch -- external API (unbottled.ai)
    upstream = await fetch(`${env.UNBOTTLED_API_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.UNBOTTLED_API_KEY}`,
      },
      body: JSON.stringify({
        model: env.UNBOTTLED_MODEL,
        messages: upstreamMessages(data.messages, locale),
        stream: true,
        max_tokens: MAX_ANSWER_TOKENS,
        temperature: 0.4,
      }),
      signal,
    });
  } catch (error) {
    slot.release();
    serverLog.error("chat.upstream_unreachable", {
      message: error instanceof Error ? error.message : String(error),
    });
    return fail({
      message: t("chat.errors.upstream"),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }

  if (!upstream.ok || !upstream.body) {
    slot.release();
    const detail = await upstream.text().catch(() => "");
    serverLog.error("chat.upstream_failed", {
      status: upstream.status,
      detail: detail.slice(0, 300),
    });
    const keyProblem =
      upstream.status === 401 ||
      upstream.status === 402 ||
      upstream.status === 403;
    return fail({
      message:
        upstream.status === 429
          ? t("chat.errors.busy")
          : keyProblem
            ? t("chat.errors.offline")
            : t("chat.errors.upstream"),
      errorType:
        upstream.status === 429
          ? ErrorResponseTypes.TOO_MANY_REQUESTS
          : ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }

  return createStreamingResponse(
    new Response(sseToText(upstream.body, slot.release), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
      },
    }),
  );
}
