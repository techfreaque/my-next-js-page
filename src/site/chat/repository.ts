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
import {
  CHAT_STREAM_CONTENT_TYPE,
  type ChatStreamEvent,
  encodeChatEvent,
} from "./stream-protocol";

/**
 * Hard cap on tokens per answer. The model reasons before it answers and the
 * reasoning counts against this cap, so it leaves room for both.
 */
export const MAX_ANSWER_TOKENS = 1400;
/** Turns kept from the visitor's history. Older ones are dropped. */
const HISTORY_TURNS = 12;
/**
 * Silence from upstream (not even a reasoning token) for this long means the
 * connection is dead: end the answer with an error instead of a spinner.
 */
export const UPSTREAM_IDLE_MS = 45_000;

const encoder = new TextEncoder();

const sseChunkSchema = z.object({
  choices: z
    .array(
      z.object({
        delta: z
          .object({
            content: z.string().nullish(),
            reasoning_content: z.string().nullish(),
            reasoning: z.string().nullish(),
          })
          .optional(),
        finish_reason: z.string().nullish(),
      }),
    )
    .optional(),
  error: z.object({ message: z.string().optional() }).optional(),
});

type SseChunk = z.infer<typeof sseChunkSchema>;

function parseSseData(json: string): SseChunk | null {
  try {
    const chunk = sseChunkSchema.safeParse(JSON.parse(json));
    return chunk.success ? chunk.data : null;
  } catch {
    return null;
  }
}

type ReadResult =
  | { kind: "data"; value: Uint8Array }
  | { kind: "end" }
  | { kind: "idle" };

async function readWithIdleLimit(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  idleMs: number,
): Promise<ReadResult> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const idle = new Promise<ReadResult>((resolve) => {
    timer = setTimeout(() => resolve({ kind: "idle" }), idleMs);
  });
  try {
    return await Promise.race([
      reader
        .read()
        .then(({ done, value }): ReadResult =>
          done || !value ? { kind: "end" } : { kind: "data", value },
        ),
      idle,
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Turns the OpenAI-compatible SSE stream from unbottled.ai into NDJSON chat
 * events. Every stream ends with exactly one `done` or `error` event.
 *
 * The old version returned from `pull()` without enqueueing whenever an
 * upstream chunk carried no answer text (role chunk, reasoning tokens, half a
 * line). A ReadableStream does not call `pull()` again after such a return,
 * so the answer froze at "Writing" forever. This loop reads until it has
 * something to emit.
 */
export function sseToChatEvents(
  upstream: ReadableStream<Uint8Array>,
  options: {
    onDone: () => void;
    upstreamError: string;
    stalledError: string;
    idleMs?: number;
  },
): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const reader = upstream.getReader();
  const idleMs = options.idleMs ?? UPSTREAM_IDLE_MS;
  let buffer = "";
  let finish: "stop" | "length" | null = null;
  let sawAnswer = false;
  let closed = false;

  const release = (): void => {
    if (!closed) {
      closed = true;
      options.onDone();
    }
  };

  /** Turns complete SSE lines into events. Returns true after [DONE]. */
  function drainLines(out: ChatStreamEvent[]): boolean {
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      const payload = line.trim();
      if (!payload.startsWith("data:")) {
        continue;
      }
      const data = payload.slice(5).trim();
      if (data === "[DONE]") {
        return true;
      }
      const chunk = parseSseData(data);
      if (!chunk) {
        continue;
      }
      if (chunk.error) {
        serverLog.error("chat.upstream_stream_error", {
          message: chunk.error.message ?? "unknown",
        });
        out.push({ type: "error", message: options.upstreamError });
        return true;
      }
      const choice = chunk.choices?.[0];
      const reasoning =
        choice?.delta?.reasoning_content ?? choice?.delta?.reasoning ?? "";
      if (reasoning) {
        out.push({ type: "reasoning", text: reasoning });
      }
      const content = choice?.delta?.content ?? "";
      if (content) {
        sawAnswer = true;
        out.push({ type: "content", text: content });
      }
      if (choice?.finish_reason) {
        finish = choice.finish_reason === "length" ? "length" : "stop";
      }
    }
    return false;
  }

  function endEvent(): ChatStreamEvent {
    if (!sawAnswer) {
      // Upstream closed without a single answer token: say so, never hang.
      return finish === "length"
        ? { type: "done", finish: "length" }
        : { type: "error", message: options.upstreamError };
    }
    return { type: "done", finish: finish ?? "stop" };
  }

  return new ReadableStream<Uint8Array>({
    async pull(controller): Promise<void> {
      const out: ChatStreamEvent[] = [];
      let ended = false;
      try {
        while (out.length === 0 && !ended) {
          const result = await readWithIdleLimit(reader, idleMs);
          if (result.kind === "idle") {
            serverLog.error("chat.upstream_stalled", { idleMs });
            await reader.cancel().catch(() => undefined);
            out.push({ type: "error", message: options.stalledError });
            ended = true;
          } else if (result.kind === "end") {
            buffer += "\n";
            drainLines(out);
            if (out.at(-1)?.type !== "error") {
              out.push(endEvent());
            }
            ended = true;
          } else {
            buffer += decoder.decode(result.value, { stream: true });
            if (drainLines(out)) {
              if (out.at(-1)?.type !== "error") {
                out.push(endEvent());
              }
              await reader.cancel().catch(() => undefined);
              ended = true;
            }
          }
        }
      } catch (error) {
        serverLog.error("chat.upstream_stream_broke", {
          message: error instanceof Error ? error.message : String(error),
        });
        out.push({ type: "error", message: options.upstreamError });
        ended = true;
      }
      if (ended) {
        release();
      }
      try {
        controller.enqueue(encoder.encode(out.map(encodeChatEvent).join("")));
        if (ended) {
          controller.close();
        }
      } catch {
        // The visitor left mid answer: the stream is already cancelled.
      }
    },
    async cancel(): Promise<void> {
      release();
      await reader.cancel().catch(() => undefined);
    },
  });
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
    new Response(
      sseToChatEvents(upstream.body, {
        onDone: slot.release,
        upstreamError: t("chat.errors.upstream"),
        stalledError: t("chat.errors.stalled"),
      }),
      {
        headers: {
          "Content-Type": CHAT_STREAM_CONTENT_TYPE,
          "Cache-Control": "no-store, no-transform",
          "X-Accel-Buffering": "no",
        },
      },
    ),
  );
}
