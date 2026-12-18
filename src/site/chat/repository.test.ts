import { describe, expect, test } from "bun:test";

import { sseToChatEvents } from "./repository";
import { type ChatStreamEvent, decodeChatEvents } from "./stream-protocol";

const encoder = new TextEncoder();

function sse(chunks: readonly string[], delayMs = 5): ReadableStream<Uint8Array> {
  let index = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller): Promise<void> {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      const chunk = chunks[index];
      index += 1;
      if (chunk === undefined) {
        controller.close();
        return;
      }
      controller.enqueue(encoder.encode(chunk));
    },
  });
}

function data(delta: Record<string, string>, finish?: string): string {
  return `data: ${JSON.stringify({ choices: [{ delta, finish_reason: finish ?? null }] })}\n\n`;
}

async function collect(stream: ReadableStream<Uint8Array>): Promise<ChatStreamEvent[]> {
  const text = await new Response(stream).text();
  return decodeChatEvents(text).events;
}

const options = {
  onDone: (): void => undefined,
  upstreamError: "upstream",
  stalledError: "stalled",
};

describe("sseToChatEvents", () => {
  test("keeps reading through reasoning-only chunks (the old hang)", async () => {
    const upstream = sse([
      data({ role: "assistant", content: "" }),
      data({ reasoning_content: "Think" }),
      data({ reasoning_content: "ing" }),
      // Half a line: no event can be emitted from this read.
      'data: {"choices":[{"delta":{"content":"Hel',
      'lo"}}]}\n\n',
      data({ content: " there" }),
      data({}, "stop"),
      "data: [DONE]\n\n",
    ]);
    const events = await collect(sseToChatEvents(upstream, options));
    expect(events.filter((e) => e.type === "reasoning").map((e) => e.type === "reasoning" ? e.text : "").join("")).toBe("Thinking");
    expect(events.filter((e) => e.type === "content").map((e) => e.type === "content" ? e.text : "").join("")).toBe("Hello there");
    expect(events.at(-1)).toEqual({ type: "done", finish: "stop" });
  });

  test("reports the length cap", async () => {
    const events = await collect(
      sseToChatEvents(sse([data({ content: "Part" }), data({}, "length")]), options),
    );
    expect(events.at(-1)).toEqual({ type: "done", finish: "length" });
  });

  test("an answer without any text ends with an error, never silence", async () => {
    const events = await collect(
      sseToChatEvents(sse([data({ reasoning_content: "We" }), data({}, "stop"), "data: [DONE]\n\n"]), options),
    );
    expect(events.at(-1)).toEqual({ type: "error", message: "upstream" });
  });

  test("a silent upstream ends with the stalled error", async () => {
    const silent = new ReadableStream<Uint8Array>({
      start(controller): void {
        controller.enqueue(encoder.encode(data({ reasoning_content: "x" })));
      },
    });
    let released = 0;
    const events = await collect(
      sseToChatEvents(silent, { ...options, onDone: () => (released += 1), idleMs: 50 }),
    );
    expect(events.at(-1)).toEqual({ type: "error", message: "stalled" });
    expect(released).toBe(1);
  });

  test("an upstream error frame becomes an error event", async () => {
    const events = await collect(
      sseToChatEvents(sse([data({ content: "a" }), `data: ${JSON.stringify({ error: { message: "boom" } })}\n\n`]), options),
    );
    expect(events.at(-1)).toEqual({ type: "error", message: "upstream" });
  });
});
