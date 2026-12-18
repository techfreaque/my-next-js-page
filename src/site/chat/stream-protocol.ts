import { z } from "zod";

/**
 * Wire format of the chat stream: one JSON event per line (NDJSON).
 *
 * Plain text chunks could not say "the model is thinking", "the answer was
 * cut off" or "the upstream broke", so the browser had to guess and could
 * wait forever. Every stream now ends with exactly one `done` or `error`
 * event; a stream that closes without one was interrupted.
 */
export const chatStreamEventSchema = z.discriminatedUnion("type", [
  /** Reasoning tokens, shown in the collapsible "Thinking" block. */
  z.object({ type: z.literal("reasoning"), text: z.string() }),
  /** Answer tokens, appended to the visible answer. */
  z.object({ type: z.literal("content"), text: z.string() }),
  /** Normal end. `length` means the answer hit the token cap. */
  z.object({
    type: z.literal("done"),
    finish: z.enum(["stop", "length"]),
  }),
  /** Upstream failed or went silent mid answer. `message` is translated. */
  z.object({ type: z.literal("error"), message: z.string() }),
]);

export type ChatStreamEvent = z.infer<typeof chatStreamEventSchema>;

export const CHAT_STREAM_CONTENT_TYPE = "application/x-ndjson; charset=utf-8";

export function encodeChatEvent(event: ChatStreamEvent): string {
  return `${JSON.stringify(event)}\n`;
}

/**
 * Splits a growing NDJSON buffer into events. Returns the events and the
 * unfinished tail to keep for the next chunk. Malformed lines are skipped.
 */
export function decodeChatEvents(buffer: string): {
  events: ChatStreamEvent[];
  rest: string;
} {
  const lines = buffer.split("\n");
  const rest = lines.pop() ?? "";
  const events: ChatStreamEvent[] = [];
  for (const line of lines) {
    if (!line.trim()) {
      continue;
    }
    try {
      const parsed = chatStreamEventSchema.safeParse(JSON.parse(line));
      if (parsed.success) {
        events.push(parsed.data);
      }
    } catch {
      // A broken line never stops the rest of the answer.
    }
  }
  return { events, rest };
}
