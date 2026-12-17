import { z } from "zod";

import { Methods } from "next-vibe/core/definition/enums";

/**
 * Request contract of the chat endpoint, free of i18n so the browser bundle
 * can import it without pulling the site dictionaries.
 */
export const CHAT_ENDPOINT = {
  method: Methods.POST,
  path: ["site", "chat"],
} as const;

/** Characters per message. Long enough for a real question, short enough to cap cost. */
export const MAX_MESSAGE_CHARS = 2000;
/** Messages per request. Older turns are dropped before the call upstream. */
export const MAX_MESSAGES = 24;

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1)
    .max(MAX_MESSAGE_CHARS * 4),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const chatRequestSchema = z.object({
  messages: z
    .array(chatMessageSchema)
    .min(1)
    .max(MAX_MESSAGES)
    .refine((messages) => messages.at(-1)?.role === "user")
    .refine((messages) =>
      messages
        .filter((message) => message.role === "user")
        .every((message) => message.content.length <= MAX_MESSAGE_CHARS),
    )
    .describe("chat.endpoint.fields.messages"),
});

export type ChatRequestInput = z.input<typeof chatRequestSchema>;
export type ChatRequestOutput = z.output<typeof chatRequestSchema>;
