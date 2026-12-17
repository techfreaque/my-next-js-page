"use client";

import { ArrowUp, Mail, Plus, Square, Trash2 } from "lucide-react";
import { Button } from "next-vibe/ui/components/button";
import { Textarea } from "next-vibe/ui/components/textarea";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { openSlimStream } from "next-vibe/core/route/slim-client";
import {
  type JSX,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { z } from "zod";

import {
  CHAT_ENDPOINT,
  type ChatMessage,
  chatMessageSchema,
  chatRequestSchema,
  MAX_MESSAGE_CHARS,
  MAX_MESSAGES,
} from "./schema";

/** Finished strings from the server, so no dictionary ships to the browser. */
export interface ChatWidgetLabels {
  placeholder: string;
  send: string;
  stop: string;
  newChat: string;
  deleteChat: string;
  savedChats: string;
  untitled: string;
  you: string;
  assistant: string;
  writing: string;
  emailInstead: string;
  upstreamError: string;
  suggestions: readonly string[];
}

interface Thread {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}

const STORAGE_KEY = "max-site:chat-threads:v1";
const MAX_THREADS = 20;

function newThread(): Thread {
  return {
    id: crypto.randomUUID(),
    title: "",
    messages: [],
    updatedAt: Date.now(),
  };
}

const storedThreadsSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    messages: z.array(chatMessageSchema),
    updatedAt: z.number(),
  }),
);

function loadThreads(): Thread[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = storedThreadsSchema.safeParse(raw ? JSON.parse(raw) : []);
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

function initialThreads(restore: boolean): Thread[] {
  const stored = restore
    ? loadThreads().toSorted((a, b) => b.updatedAt - a.updatedAt)
    : [];
  return stored.length > 0 ? stored : [newThread()];
}

const markdownComponents: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener nofollow">
      {children}
    </a>
  ),
};

const noopSubscribe = (): (() => void) => () => undefined;

function saveThreads(threads: readonly Thread[]): void {
  try {
    const kept = threads.filter((thread) => thread.messages.length > 0);
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(kept.slice(0, MAX_THREADS)),
    );
  } catch {
    // Private mode or full storage: the chat still works for this visit.
  }
}

function titleFrom(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > 48 ? `${clean.slice(0, 47)}…` : clean;
}

interface ChatWidgetProps {
  locale: CountryLanguage;
  labels: ChatWidgetLabels;
  email: string;
}

/**
 * Server HTML and the first client render show an empty chat; right after
 * hydration the widget remounts with the threads saved in this browser.
 */
export function ChatWidget(props: ChatWidgetProps): JSX.Element {
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  return (
    <ChatPanel
      key={hydrated ? "browser" : "server"}
      restore={hydrated}
      {...props}
    />
  );
}

function ChatPanel({
  locale,
  labels,
  email,
  restore,
}: ChatWidgetProps & { restore: boolean }): JSX.Element {
  const [threads, setThreads] = useState<Thread[]>(() =>
    initialThreads(restore),
  );
  const [activeId, setActiveId] = useState<string>(() => threads[0]?.id ?? "");
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const active = threads.find((thread) => thread.id === activeId);
  const activeMessages = active?.messages;
  const messages = activeMessages ?? [];
  const savedThreads = threads.filter((thread) => thread.messages.length > 0);

  useEffect(() => {
    const element = scrollRef.current;
    if (element && activeMessages?.length) {
      element.scrollTop = element.scrollHeight;
    }
  }, [activeMessages]);

  function updateThread(id: string, update: (thread: Thread) => Thread): void {
    setThreads((current) =>
      current.map((thread) => (thread.id === id ? update(thread) : thread)),
    );
  }

  function persist(): void {
    setThreads((current) => {
      saveThreads(current);
      return current;
    });
  }

  async function send(text: string): Promise<void> {
    const question = text.trim();
    if (!question || streaming || !active) {
      return;
    }
    setError(null);
    setInput("");
    const threadId = active.id;
    const history: ChatMessage[] = [
      ...active.messages,
      { role: "user", content: question },
    ];
    updateThread(threadId, (thread) => ({
      ...thread,
      title: thread.title || titleFrom(question),
      messages: [...history, { role: "assistant", content: "" }],
      updatedAt: Date.now(),
    }));

    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming(true);

    const appendAnswer = (chunk: string): void =>
      updateThread(threadId, (thread) => {
        const last = thread.messages.at(-1);
        if (!last || last.role !== "assistant") {
          return thread;
        }
        return {
          ...thread,
          messages: [
            ...thread.messages.slice(0, -1),
            { role: "assistant", content: last.content + chunk },
          ],
        };
      });
    const dropEmptyAnswer = (): void =>
      updateThread(threadId, (thread) => {
        const last = thread.messages.at(-1);
        return last?.role === "assistant" && !last.content.trim()
          ? { ...thread, messages: thread.messages.slice(0, -1) }
          : thread;
      });

    const result = await openSlimStream({
      endpoint: { ...CHAT_ENDPOINT, requestSchema: chatRequestSchema },
      locale,
      data: { messages: history.slice(-MAX_MESSAGES) },
      signal: controller.signal,
    });

    if (!result.success) {
      dropEmptyAnswer();
      setError(controller.signal.aborted ? null : result.message);
      setStreaming(false);
      persist();
      return;
    }

    const reader = result.data.getReader();
    const decoder = new TextDecoder();
    let received = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        const chunk = decoder.decode(value, { stream: true });
        received += chunk.length;
        appendAnswer(chunk);
      }
    } catch {
      // Stopped by the visitor or a dropped connection: keep what arrived.
    }
    if (received === 0) {
      dropEmptyAnswer();
      if (!controller.signal.aborted) {
        setError(labels.upstreamError);
      }
    }
    abortRef.current = null;
    setStreaming(false);
    persist();
  }

  function stop(): void {
    abortRef.current?.abort();
  }

  function startNewChat(): void {
    if (streaming) {
      return;
    }
    const thread = newThread();
    setThreads((current) => [
      thread,
      ...current.filter((entry) => entry.messages.length > 0),
    ]);
    setActiveId(thread.id);
    setError(null);
  }

  function deleteActive(): void {
    if (streaming || !active) {
      return;
    }
    const remaining = threads.filter((thread) => thread.id !== active.id);
    const next = remaining[0] ?? newThread();
    const updated = remaining.length > 0 ? remaining : [next];
    setThreads(updated);
    saveThreads(updated);
    setActiveId(next.id);
    setError(null);
  }

  return (
    <div className="flex h-[min(42rem,calc(100dvh-7rem))] min-h-[30rem] flex-col overflow-hidden rounded-3xl border bg-card shadow-sm">
      <div className="flex items-center gap-2 border-b px-3 py-2.5 sm:px-4">
        {savedThreads.length > 1 ? (
          <label className="min-w-0 flex-1">
            <span className="sr-only">{labels.savedChats}</span>
            <select
              value={activeId}
              onChange={(event) => {
                setActiveId(event.target.value);
                setError(null);
              }}
              disabled={streaming}
              className="w-full truncate rounded-lg border-none bg-transparent py-1.5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring"
            >
              {threads.map((thread) => (
                <option key={thread.id} value={thread.id}>
                  {thread.title || labels.untitled}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p className="min-w-0 flex-1 truncate px-1 text-sm font-medium">
            {active?.title || labels.untitled}
          </p>
        )}
        <Button
          variant="ghost"
          size="xs"
          onClick={startNewChat}
          disabled={streaming || messages.length === 0}
          title={labels.newChat}
          className="rounded-full"
        >
          <Plus />
          <span className="hidden sm:inline">{labels.newChat}</span>
        </Button>
        <Button
          variant="ghost"
          size="xs"
          onClick={deleteActive}
          disabled={streaming || messages.length === 0}
          title={labels.deleteChat}
          className="rounded-full px-2"
        >
          <Trash2 />
          <span className="sr-only">{labels.deleteChat}</span>
        </Button>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col justify-end gap-2">
            {labels.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void send(suggestion)}
                className="w-fit max-w-full rounded-2xl border bg-background px-4 py-2.5 text-left text-sm transition-colors hover:border-signal/60 hover:text-foreground"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : (
          messages.map((message, position) =>
            message.role === "user" ? (
              <div key={position} className="flex justify-end">
                <p className="sr-only">{labels.you}:</p>
                <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-[0.9375rem] leading-relaxed text-primary-foreground">
                  {message.content}
                </div>
              </div>
            ) : (
              <div key={position} className="flex gap-3">
                <span
                  className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-signal/15 font-mono text-[0.65rem] font-semibold text-signal"
                  aria-hidden
                >
                  M
                </span>
                <div className="min-w-0 flex-1">
                  <p className="sr-only">{labels.assistant}:</p>
                  {message.content ? (
                    <div className="prose-chat">
                      <Markdown
                        remarkPlugins={[remarkGfm]}
                        components={markdownComponents}
                      >
                        {message.content}
                      </Markdown>
                    </div>
                  ) : (
                    <p className="flex items-center gap-2 pt-1 text-sm text-muted-foreground">
                      {labels.writing}
                      <span className="flex gap-1" aria-hidden>
                        <span className="size-1 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                        <span className="size-1 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                        <span className="size-1 animate-bounce rounded-full bg-current" />
                      </span>
                    </p>
                  )}
                </div>
              </div>
            ),
          )
        )}
        {error ? (
          <div
            role="alert"
            className="rounded-2xl border border-signal/40 bg-signal/10 px-4 py-3 text-sm leading-relaxed"
          >
            <p>{error}</p>
            <a
              href={`mailto:${email}`}
              className="mt-2 inline-flex items-center gap-1.5 font-medium text-signal underline-offset-4 hover:underline"
            >
              <Mail className="size-4" aria-hidden />
              {labels.emailInstead}
            </a>
          </div>
        ) : null}
      </div>

      <form
        className="border-t p-3 sm:p-4"
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
      >
        <div className="flex items-end gap-2 rounded-2xl border bg-background p-1.5 focus-within:ring-2 focus-within:ring-ring/40">
          <label htmlFor="site-chat-input" className="sr-only">
            {labels.placeholder}
          </label>
          <Textarea
            id="site-chat-input"
            value={input}
            onChangeText={setInput}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(input);
              }
            }}
            placeholder={labels.placeholder}
            maxLength={MAX_MESSAGE_CHARS}
            minRows={1}
            maxRows={6}
            className="min-w-0 flex-1 border-none bg-transparent px-3 py-2 text-[0.9375rem] shadow-none focus-visible:ring-0"
          />
          {streaming ? (
            <Button
              type="button"
              size="icon"
              variant="secondary"
              onClick={stop}
              title={labels.stop}
              className="size-10 shrink-0 rounded-xl"
            >
              <Square className="fill-current" />
              <span className="sr-only">{labels.stop}</span>
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim()}
              title={labels.send}
              className="size-10 shrink-0 rounded-xl"
            >
              <ArrowUp />
              <span className="sr-only">{labels.send}</span>
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
