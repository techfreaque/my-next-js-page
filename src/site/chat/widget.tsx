"use client";

import {
  AlertTriangle,
  ArrowUp,
  Brain,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MessageSquare,
  PanelLeft,
  Pencil,
  Plus,
  RotateCcw,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "next-vibe/ui/components/button";
import {
  Textarea,
  type TextareaRefObject,
} from "next-vibe/ui/components/textarea";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { openSlimStream } from "next-vibe/core/route/slim-client";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  type JSX,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { ChatMarkdown } from "./chat-markdown";
import {
  loadThreads,
  newId,
  newThread,
  requestHistory,
  saveThreads,
  type Thread,
  type ThreadMessage,
  titleFrom,
} from "./chat-store";
import { copyText } from "./copy-text";
import {
  CHAT_ENDPOINT,
  chatRequestSchema,
  MAX_MESSAGE_CHARS,
  MAX_MESSAGES,
} from "./schema";
import { decodeChatEvents } from "./stream-protocol";

/** Finished strings from the server, so no dictionary ships to the browser. */
export interface ChatWidgetLabels {
  placeholder: string;
  send: string;
  stop: string;
  newChat: string;
  deleteChat: string;
  chats: string;
  showChats: string;
  hideChats: string;
  noChats: string;
  untitled: string;
  you: string;
  assistant: string;
  assistantName: string;
  greeting: string;
  greetingBody: string;
  writing: string;
  thinking: string;
  thoughtFor: string;
  copy: string;
  copied: string;
  retry: string;
  edit: string;
  save: string;
  cancel: string;
  stopped: string;
  stoppedEmpty: string;
  cutOff: string;
  interrupted: string;
  stalled: string;
  composerHint: string;
  emailInstead: string;
  upstreamError: string;
  suggestions: readonly string[];
}

/** No byte for this long (not even a reasoning token) means the line is dead. */
const CLIENT_IDLE_MS = 70_000;

const noopSubscribe = (): (() => void) => () => undefined;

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

function initialThreads(restore: boolean): Thread[] {
  // Reopen the latest conversation; "New chat" starts a fresh one.
  const stored = restore ? loadThreads() : [];
  return stored.length > 0 ? stored : [newThread()];
}

type MessagePatch = Partial<Omit<ThreadMessage, "id" | "role" | "createdAt">>;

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
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const stickRef = useRef(true);
  const inputRef = useRef<TextareaRefObject | null>(null);

  const streaming = streamingId !== null;
  const active = threads.find((thread) => thread.id === activeId);
  const messages = useMemo(() => active?.messages ?? [], [active]);
  const savedThreads = threads.filter((thread) => thread.messages.length > 0);
  const codeLabels = useMemo(
    () => ({ copy: labels.copy, copied: labels.copied }),
    [labels.copy, labels.copied],
  );

  // Persist whenever a turn settles. Mid-stream writes would cost a full
  // localStorage write per token.
  useEffect(() => {
    if (restore && !streaming) {
      saveThreads(threads);
    }
  }, [threads, streaming, restore]);

  // Follow the answer while the visitor is at the bottom; leave them alone
  // once they scroll up to read.
  useEffect(() => {
    const element = scrollRef.current;
    if (!element) {
      return undefined;
    }
    const follow = (): void => {
      if (stickRef.current) {
        element.scrollTop = element.scrollHeight;
      }
    };
    follow();
    const observer = new MutationObserver(follow);
    observer.observe(element, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return (): void => observer.disconnect();
  }, []);

  useEffect(
    () => (): void => {
      abortRef.current?.abort();
    },
    [],
  );

  function patchMessage(
    threadId: string,
    messageId: string,
    patch: (message: ThreadMessage) => MessagePatch,
  ): void {
    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              messages: thread.messages.map((message) =>
                message.id === messageId
                  ? { ...message, ...patch(message) }
                  : message,
              ),
            }
          : thread,
      ),
    );
  }

  /**
   * Streams one answer into `assistantId`. The thread must already hold the
   * messages in `history` followed by that (empty) assistant message.
   */
  async function streamAnswer(
    threadId: string,
    history: readonly ThreadMessage[],
    assistantId: string,
  ): Promise<void> {
    const controller = new AbortController();
    abortRef.current = controller;
    setStreamingId(assistantId);
    stickRef.current = true;

    const watchdog: {
      stalled: boolean;
      timer: ReturnType<typeof setTimeout> | undefined;
    } = { stalled: false, timer: undefined };
    const armIdle = (): void => {
      clearTimeout(watchdog.timer);
      watchdog.timer = setTimeout(() => {
        watchdog.stalled = true;
        controller.abort();
      }, CLIENT_IDLE_MS);
    };
    armIdle();

    const settle = (patch: MessagePatch): void => {
      clearTimeout(watchdog.timer);
      patchMessage(threadId, assistantId, () => patch);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setStreamingId((current) => (current === assistantId ? null : current));
    };

    const result = await openSlimStream({
      endpoint: { ...CHAT_ENDPOINT, requestSchema: chatRequestSchema },
      locale,
      data: { messages: requestHistory(history).slice(-MAX_MESSAGES) },
      signal: controller.signal,
    });

    if (!result.success) {
      if (controller.signal.aborted && !watchdog.stalled) {
        settle({ status: "stopped" });
      } else {
        settle({
          status: "error",
          error: watchdog.stalled ? labels.stalled : result.message,
        });
      }
      return;
    }

    const reader = result.data.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let content = "";
    let reasoning = "";
    let reasoningStart: number | null = null;
    let reasoningMs: number | undefined;
    let ending: MessagePatch | null = null;

    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        armIdle();
        buffer += decoder.decode(value, { stream: true });
        const decoded = decodeChatEvents(buffer);
        buffer = decoded.rest;
        for (const event of decoded.events) {
          if (event.type === "reasoning") {
            reasoningStart ??= Date.now();
            reasoning += event.text;
          } else if (event.type === "content") {
            if (reasoningStart !== null && reasoningMs === undefined) {
              reasoningMs = Date.now() - reasoningStart;
            }
            content += event.text;
          } else if (event.type === "done") {
            ending = { status: event.finish === "length" ? "cut" : "done" };
          } else {
            ending = { status: "error", error: event.message };
          }
        }
        if (decoded.events.length > 0) {
          const snapshot = { content, reasoning, reasoningMs };
          patchMessage(threadId, assistantId, () => snapshot);
        }
      }
    } catch {
      // Aborted by the visitor, the idle guard or a dropped connection.
    }

    if (reasoningStart !== null && reasoningMs === undefined) {
      reasoningMs = Date.now() - reasoningStart;
    }
    const base = { content, reasoning, reasoningMs };
    if (ending) {
      settle({ ...base, ...ending });
    } else if (controller.signal.aborted && !watchdog.stalled) {
      settle({ ...base, status: "stopped" });
    } else {
      settle({
        ...base,
        status: "error",
        error: watchdog.stalled ? labels.stalled : labels.interrupted,
      });
    }
  }

  function send(text: string): void {
    const question = text.trim();
    if (!question || streaming || !active) {
      return;
    }
    setInput("");
    const userMessage: ThreadMessage = {
      id: newId(),
      role: "user",
      content: question,
      createdAt: Date.now(),
    };
    const assistantMessage: ThreadMessage = {
      id: newId(),
      role: "assistant",
      content: "",
      createdAt: Date.now(),
    };
    const history = [...active.messages, userMessage];
    const threadId = active.id;
    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              title: thread.title || titleFrom(question),
              messages: [...history, assistantMessage],
              updatedAt: Date.now(),
            }
          : thread,
      ),
    );
    void streamAnswer(threadId, history, assistantMessage.id);
  }

  /** Re-asks from the user message before `assistantId`. */
  function retry(assistantId: string): void {
    if (streaming || !active) {
      return;
    }
    const index = active.messages.findIndex(
      (message) => message.id === assistantId,
    );
    if (index < 1) {
      return;
    }
    const history = active.messages.slice(0, index);
    const fresh: ThreadMessage = {
      id: newId(),
      role: "assistant",
      content: "",
      createdAt: Date.now(),
    };
    const threadId = active.id;
    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId
          ? { ...thread, messages: [...history, fresh], updatedAt: Date.now() }
          : thread,
      ),
    );
    void streamAnswer(threadId, history, fresh.id);
  }

  /** Replaces a question, drops everything after it and asks again. */
  function resubmit(userId: string, text: string): void {
    const question = text.trim();
    if (streaming || !active || !question) {
      return;
    }
    const index = active.messages.findIndex((message) => message.id === userId);
    const original = active.messages[index];
    if (!original) {
      return;
    }
    const edited: ThreadMessage = { ...original, content: question };
    const history = [...active.messages.slice(0, index), edited];
    const fresh: ThreadMessage = {
      id: newId(),
      role: "assistant",
      content: "",
      createdAt: Date.now(),
    };
    const threadId = active.id;
    setEditingId(null);
    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              title: index === 0 ? titleFrom(question) : thread.title,
              messages: [...history, fresh],
              updatedAt: Date.now(),
            }
          : thread,
      ),
    );
    void streamAnswer(threadId, history, fresh.id);
  }

  function stop(): void {
    abortRef.current?.abort();
  }

  function openThread(id: string): void {
    if (streaming) {
      return;
    }
    setActiveId(id);
    setEditingId(null);
    setListOpen(false);
  }

  function startNewChat(): void {
    if (streaming) {
      return;
    }
    const empty = threads.find((thread) => thread.messages.length === 0);
    if (empty) {
      openThread(empty.id);
    } else {
      const thread = newThread();
      setThreads((current) => [thread, ...current]);
      openThread(thread.id);
    }
    inputRef.current?.focus();
  }

  function deleteThread(id: string): void {
    if (streaming) {
      return;
    }
    const remaining = threads.filter((thread) => thread.id !== id);
    const withEmpty = remaining.some((thread) => thread.messages.length === 0)
      ? remaining
      : [newThread(), ...remaining];
    setThreads(withEmpty);
    if (id === activeId) {
      setActiveId(withEmpty[0]?.id ?? "");
      setEditingId(null);
    }
  }

  const threadList = (
    <ThreadList
      threads={savedThreads}
      activeId={activeId}
      disabled={streaming}
      labels={labels}
      onOpen={openThread}
      onDelete={deleteThread}
      onNew={startNewChat}
    />
  );

  return (
    <div className="relative flex h-[min(46rem,calc(100dvh-6rem))] min-h-[32rem] overflow-hidden rounded-3xl border bg-card shadow-sm">
      <aside
        className="hidden w-64 shrink-0 flex-col border-r bg-muted/30 md:flex"
        aria-label={labels.chats}
      >
        {threadList}
      </aside>

      {listOpen ? (
        <div className="absolute inset-0 z-20 flex md:hidden">
          <aside
            className="flex w-[82%] max-w-xs flex-col border-r bg-card shadow-xl"
            aria-label={labels.chats}
          >
            {threadList}
          </aside>
          <button
            type="button"
            className="flex-1 bg-background/60 backdrop-blur-[2px]"
            onClick={() => setListOpen(false)}
            aria-label={labels.hideChats}
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-1.5 border-b px-2.5 py-2 sm:px-4">
          <Button
            variant="ghost"
            size="unset"
            className="size-9 rounded-full md:hidden"
            onClick={() => setListOpen(true)}
            title={labels.showChats}
          >
            <PanelLeft className="size-4" />
            <span className="sr-only">{labels.showChats}</span>
          </Button>
          <AssistantAvatar />
          <div className="min-w-0 flex-1 px-1">
            <p className="truncate text-sm font-medium leading-tight">
              {active?.title || labels.assistantName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {streaming ? labels.writing : "unbottled.ai API"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="unset"
            className="size-9 rounded-full md:hidden"
            onClick={startNewChat}
            disabled={streaming || messages.length === 0}
            title={labels.newChat}
          >
            <Plus className="size-4" />
            <span className="sr-only">{labels.newChat}</span>
          </Button>
        </div>

        <div
          ref={scrollRef}
          onScroll={(event) => {
            const element = event.currentTarget;
            stickRef.current =
              element.scrollHeight - element.scrollTop - element.clientHeight <
              48;
          }}
          className="flex-1 overflow-y-auto overscroll-contain"
        >
          {messages.length === 0 ? (
            <EmptyState labels={labels} onPick={send} />
          ) : (
            <div
              className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6"
              aria-live="polite"
            >
              {messages.map((message, index) =>
                message.role === "user" ? (
                  <UserMessage
                    key={message.id}
                    message={message}
                    labels={labels}
                    editing={editingId === message.id}
                    disabled={streaming}
                    onEdit={() => setEditingId(message.id)}
                    onCancelEdit={() => setEditingId(null)}
                    onSave={(text) => resubmit(message.id, text)}
                  />
                ) : (
                  <AssistantMessage
                    key={message.id}
                    message={message}
                    labels={labels}
                    codeLabels={codeLabels}
                    email={email}
                    streaming={streamingId === message.id}
                    isLast={index === messages.length - 1}
                    disabled={streaming}
                    onRetry={() => retry(message.id)}
                  />
                ),
              )}
            </div>
          )}
        </div>

        <form
          className="px-3 pb-3 pt-1 sm:px-4 sm:pb-4"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <div className="mx-auto max-w-3xl">
            <div className="flex items-end gap-2 rounded-2xl border bg-background p-1.5 shadow-sm transition-shadow focus-within:border-signal/50 focus-within:ring-2 focus-within:ring-signal/15">
              <label htmlFor="site-chat-input" className="sr-only">
                {labels.placeholder}
              </label>
              <Textarea
                ref={inputRef}
                id="site-chat-input"
                value={input}
                onChangeText={setInput}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    send(input);
                  }
                }}
                placeholder={labels.placeholder}
                maxLength={MAX_MESSAGE_CHARS}
                minRows={1}
                maxRows={8}
                rows={1}
                className="min-h-0 min-w-0 flex-1 resize-none border-none bg-transparent px-3 py-2 text-[0.9375rem] leading-6 shadow-none focus-visible:ring-0"
              />
              {streaming ? (
                <Button
                  type="button"
                  size="unset"
                  variant="secondary"
                  onClick={stop}
                  title={labels.stop}
                  className="size-10 shrink-0 rounded-xl"
                >
                  <Square className="size-3.5 fill-current" />
                  <span className="sr-only">{labels.stop}</span>
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="unset"
                  disabled={!input.trim()}
                  title={labels.send}
                  className="size-10 shrink-0 rounded-xl"
                >
                  <ArrowUp className="size-4" />
                  <span className="sr-only">{labels.send}</span>
                </Button>
              )}
            </div>
            <div className="mt-1.5 flex justify-between gap-3 px-2 text-[0.7rem] text-muted-foreground">
              <span className="hidden sm:inline">{labels.composerHint}</span>
              {input.length > MAX_MESSAGE_CHARS * 0.8 ? (
                <span className="ml-auto tabular-nums">
                  {input.length} / {MAX_MESSAGE_CHARS}
                </span>
              ) : null}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function AssistantAvatar({ className }: { className?: string }): JSX.Element {
  return (
    <span
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full bg-signal/15 font-mono text-[0.7rem] font-semibold text-signal",
        className,
      )}
      aria-hidden
    >
      M
    </span>
  );
}

function ThreadList({
  threads,
  activeId,
  disabled,
  labels,
  onOpen,
  onDelete,
  onNew,
}: {
  threads: readonly Thread[];
  activeId: string;
  disabled: boolean;
  labels: ChatWidgetLabels;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
}): JSX.Element {
  return (
    <>
      <div className="p-3">
        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start gap-2 rounded-xl bg-background"
          onClick={onNew}
          disabled={disabled}
        >
          <Plus className="size-4" />
          {labels.newChat}
        </Button>
      </div>
      <p className="px-4 pb-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
        {labels.chats}
      </p>
      <nav className="flex-1 overflow-y-auto px-2 pb-3">
        {threads.length === 0 ? (
          <p className="px-2 py-3 text-xs leading-relaxed text-muted-foreground">
            {labels.noChats}
          </p>
        ) : (
          <ul className="space-y-0.5">
            {threads.map((thread) => (
              <li key={thread.id} className="group relative">
                <button
                  type="button"
                  onClick={() => onOpen(thread.id)}
                  disabled={disabled && thread.id !== activeId}
                  aria-current={thread.id === activeId ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg py-2 pl-2.5 pr-9 text-left text-sm transition-colors",
                    thread.id === activeId
                      ? "bg-signal/10 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <MessageSquare className="size-3.5 shrink-0 opacity-60" />
                  <span className="truncate">
                    {thread.title || labels.untitled}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(thread.id)}
                  disabled={disabled}
                  title={labels.deleteChat}
                  className="absolute right-1 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground opacity-100 transition hover:bg-background hover:text-foreground disabled:opacity-30 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
                >
                  <Trash2 className="size-3.5" />
                  <span className="sr-only">{labels.deleteChat}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </>
  );
}

function EmptyState({
  labels,
  onPick,
}: {
  labels: ChatWidgetLabels;
  onPick: (text: string) => void;
}): JSX.Element {
  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col justify-end gap-6 px-4 py-6 sm:px-6">
      <div className="flex items-start gap-3">
        <AssistantAvatar className="size-9 text-xs" />
        <div>
          <p className="font-medium">{labels.greeting}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {labels.greetingBody}
          </p>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {labels.suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onPick(suggestion)}
            className="rounded-2xl border bg-background px-4 py-3 text-left text-sm leading-snug transition-colors hover:border-signal/50 hover:bg-signal/5"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

function ActionButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: JSX.Element;
}): JSX.Element {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}

function CopyAction({
  text,
  labels,
}: {
  text: string;
  labels: ChatWidgetLabels;
}): JSX.Element {
  const [copied, setCopied] = useState(false);
  return (
    <ActionButton
      label={copied ? labels.copied : labels.copy}
      onClick={() => {
        void (async (): Promise<void> => {
          if (await copyText(text)) {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }
        })();
      }}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </ActionButton>
  );
}

function UserMessage({
  message,
  labels,
  editing,
  disabled,
  onEdit,
  onCancelEdit,
  onSave,
}: {
  message: ThreadMessage;
  labels: ChatWidgetLabels;
  editing: boolean;
  disabled: boolean;
  onEdit: () => void;
  onCancelEdit: () => void;
  onSave: (text: string) => void;
}): JSX.Element {
  const [draft, setDraft] = useState(message.content);
  if (editing) {
    return (
      <form
        className="ml-auto w-full max-w-[85%] rounded-2xl border bg-background p-2 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(draft);
        }}
      >
        <label className="sr-only" htmlFor={`edit-${message.id}`}>
          {labels.edit}
        </label>
        <Textarea
          id={`edit-${message.id}`}
          value={draft}
          onChangeText={setDraft}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSave(draft);
            } else if (event.key === "Escape") {
              onCancelEdit();
            }
          }}
          maxLength={MAX_MESSAGE_CHARS}
          minRows={1}
          maxRows={8}
          rows={1}
          className="resize-none border-none bg-transparent px-2 py-1.5 text-[0.9375rem] leading-6 shadow-none focus-visible:ring-0"
        />
        <div className="mt-1 flex justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={onCancelEdit}
          >
            {labels.cancel}
          </Button>
          <Button type="submit" size="xs" disabled={!draft.trim()}>
            {labels.save}
          </Button>
        </div>
      </form>
    );
  }
  return (
    <div className="group flex flex-col items-end gap-1">
      <p className="sr-only">{labels.you}:</p>
      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-[0.9375rem] leading-relaxed text-primary-foreground">
        {message.content}
      </div>
      <div className="flex gap-0.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
        <CopyAction text={message.content} labels={labels} />
        <ActionButton
          label={labels.edit}
          onClick={() => {
            setDraft(message.content);
            onEdit();
          }}
          disabled={disabled}
        >
          <Pencil className="size-3.5" />
        </ActionButton>
      </div>
    </div>
  );
}

function ReasoningBlock({
  reasoning,
  reasoningMs,
  live,
  labels,
}: {
  reasoning: string;
  reasoningMs: number | undefined;
  live: boolean;
  labels: ChatWidgetLabels;
}): JSX.Element {
  const [open, setOpen] = useState<boolean | null>(null);
  const expanded = open ?? live;
  const seconds = Math.max(1, Math.round((reasoningMs ?? 0) / 1000));
  return (
    <div
      className={cn(
        "mb-3 rounded-xl border transition-colors",
        expanded ? "border-signal/30 bg-signal/5" : "border-border bg-muted/40",
      )}
    >
      <button
        type="button"
        onClick={() => setOpen(!expanded)}
        aria-expanded={expanded}
        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 transition-transform",
            expanded ? "" : "-rotate-90",
          )}
        />
        <Brain className="size-3.5 shrink-0 text-signal" />
        <span className="flex-1">
          {live
            ? labels.thinking
            : labels.thoughtFor.replace("{{seconds}}", String(seconds))}
        </span>
        {live ? (
          <span className="size-3 shrink-0 animate-spin rounded-full border-2 border-signal border-t-transparent" />
        ) : null}
      </button>
      {expanded ? (
        <div className="max-h-56 overflow-y-auto whitespace-pre-wrap px-3 pb-3 text-xs leading-relaxed text-muted-foreground">
          {reasoning}
        </div>
      ) : null}
    </div>
  );
}

function AssistantMessage({
  message,
  labels,
  codeLabels,
  email,
  streaming,
  isLast,
  disabled,
  onRetry,
}: {
  message: ThreadMessage;
  labels: ChatWidgetLabels;
  codeLabels: { copy: string; copied: string };
  email: string;
  streaming: boolean;
  isLast: boolean;
  disabled: boolean;
  onRetry: () => void;
}): JSX.Element {
  const hasContent = message.content.trim().length > 0;
  const reasoning = message.reasoning ?? "";
  const thinkingLive = streaming && !hasContent;
  const showRetry =
    !streaming && (isLast || message.status === "error") && !disabled;

  return (
    <div className="group flex gap-3">
      <AssistantAvatar className="mt-0.5 hidden sm:flex" />
      <div className="min-w-0 flex-1">
        <p className="mb-1.5 flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <AssistantAvatar className="size-5 text-[0.6rem] sm:hidden" />
          <span className="sr-only">{labels.assistant}: </span>
          {labels.assistantName}
        </p>

        {reasoning ? (
          <ReasoningBlock
            reasoning={reasoning}
            reasoningMs={message.reasoningMs}
            live={thinkingLive}
            labels={labels}
          />
        ) : null}

        {hasContent ? (
          <ChatMarkdown content={message.content} labels={codeLabels} />
        ) : null}

        {streaming && !hasContent && !reasoning ? (
          <p className="flex items-center gap-2 pt-0.5 text-sm text-muted-foreground">
            {labels.writing}
            <span className="flex gap-1" aria-hidden>
              <span className="size-1 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
              <span className="size-1 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
              <span className="size-1 animate-bounce rounded-full bg-current" />
            </span>
          </p>
        ) : null}
        {streaming && hasContent ? (
          <span
            className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-signal align-[-2px]"
            aria-hidden
          />
        ) : null}

        {message.status === "error" ? (
          <div
            role="alert"
            className="mt-2 rounded-2xl border border-signal/40 bg-signal/10 px-4 py-3 text-sm leading-relaxed"
          >
            <p className="flex items-start gap-2">
              <AlertTriangle
                className="mt-0.5 size-4 shrink-0 text-signal"
                aria-hidden
              />
              {message.error ?? labels.upstreamError}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button
                size="xs"
                className="gap-1.5 rounded-full"
                onClick={onRetry}
                disabled={disabled}
              >
                <RotateCcw className="size-3.5" />
                {labels.retry}
              </Button>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-signal underline-offset-4 hover:underline"
              >
                <Mail className="size-3.5" aria-hidden />
                {labels.emailInstead}
              </a>
            </div>
          </div>
        ) : null}

        {message.status === "stopped" ? (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <X className="size-3.5" aria-hidden />
            {hasContent ? labels.stopped : labels.stoppedEmpty}
          </p>
        ) : null}
        {message.status === "cut" ? (
          <p className="mt-2 text-xs text-muted-foreground">{labels.cutOff}</p>
        ) : null}

        {!streaming && message.status !== "error" ? (
          <div className="mt-1.5 flex gap-0.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            {hasContent ? (
              <CopyAction text={message.content} labels={labels} />
            ) : null}
            {showRetry ? (
              <ActionButton label={labels.retry} onClick={onRetry}>
                <RotateCcw className="size-3.5" />
              </ActionButton>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
