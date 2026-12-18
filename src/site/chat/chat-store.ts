import { z } from "zod";

import type { ChatMessage } from "./schema";

/**
 * Threads live in the visitor's browser only (localStorage). This module owns
 * their shape, the migration from the first version and the request history
 * built from them.
 */

export const messageStatusSchema = z.enum(["done", "stopped", "cut", "error"]);
export type MessageStatus = z.infer<typeof messageStatusSchema>;

const storedMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  reasoning: z.string().optional(),
  reasoningMs: z.number().optional(),
  status: messageStatusSchema.optional(),
  error: z.string().optional(),
  createdAt: z.number(),
});

export type ThreadMessage = z.infer<typeof storedMessageSchema>;

const storedThreadSchema = z.object({
  id: z.string(),
  title: z.string(),
  messages: z.array(storedMessageSchema),
  updatedAt: z.number(),
});

export type Thread = z.infer<typeof storedThreadSchema>;

const STORAGE_KEY = "max-site:chat-threads:v2";
const LEGACY_STORAGE_KEY = "max-site:chat-threads:v1";
const MAX_THREADS = 30;

const legacyThreadsSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    messages: z.array(
      z.object({ role: z.enum(["user", "assistant"]), content: z.string() }),
    ),
    updatedAt: z.number(),
  }),
);

export function newId(): string {
  return crypto.randomUUID();
}

export function newThread(): Thread {
  return { id: newId(), title: "", messages: [], updatedAt: Date.now() };
}

function readJson(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parseStored(raw: string | null): Thread[] | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = z.array(storedThreadSchema).safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

function parseLegacy(raw: string | null): Thread[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed = legacyThreadsSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return [];
    }
    return parsed.data.map((thread) => ({
      ...thread,
      messages: thread.messages.map((message, index) => ({
        id: `${thread.id}-${index}`,
        role: message.role,
        content: message.content,
        status: "done" as const,
        createdAt: thread.updatedAt,
      })),
    }));
  } catch {
    return [];
  }
}

export function loadThreads(): Thread[] {
  const stored =
    parseStored(readJson(STORAGE_KEY)) ??
    parseLegacy(readJson(LEGACY_STORAGE_KEY));
  return stored
    .filter((thread) => thread.messages.length > 0)
    .toSorted((a, b) => b.updatedAt - a.updatedAt);
}

export function saveThreads(threads: readonly Thread[]): void {
  try {
    const kept = threads
      .filter((thread) => thread.messages.length > 0)
      .slice(0, MAX_THREADS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(kept));
  } catch {
    // Private mode or full storage: the chat still works for this visit.
  }
}

export function titleFrom(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > 60 ? `${clean.slice(0, 59)}…` : clean;
}

/**
 * The conversation sent upstream: every user message and every assistant
 * answer that has text. Failed answers are left out; they are UI only.
 */
export function requestHistory(
  messages: readonly ThreadMessage[],
): ChatMessage[] {
  return messages
    .filter(
      (message) =>
        message.role === "user" ||
        (message.status !== "error" && message.content.trim().length > 0),
    )
    .map((message) => ({ role: message.role, content: message.content }))
    .filter((message) => message.content.trim().length > 0);
}
