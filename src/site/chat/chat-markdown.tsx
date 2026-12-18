"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { type JSX, memo, useMemo, useState } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { copyText } from "./copy-text";

/**
 * Markdown for assistant answers, styled after unbottled.ai's chat renderer
 * (code blocks with a language bar and copy button, framed tables, external
 * links marked) but in this site's colors and without its heavy syntax
 * highlighter, so the page stays light.
 */

interface CodeLabels {
  copy: string;
  copied: string;
}

function CodeBlock({
  code,
  language,
  labels,
}: {
  code: string;
  language: string;
  labels: CodeLabels;
}): JSX.Element {
  const [copied, setCopied] = useState(false);
  return (
    <div className="not-prose my-3 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5">
        <span className="font-mono text-[0.7rem] uppercase tracking-wider text-zinc-400">
          {language}
        </span>
        <button
          type="button"
          onClick={() => {
            void (async (): Promise<void> => {
              if (await copyText(code)) {
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }
            })();
          }}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden />
          ) : (
            <Copy className="size-3.5" aria-hidden />
          )}
          {copied ? labels.copied : labels.copy}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function buildComponents(labels: CodeLabels): Components {
  return {
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener nofollow"
        className="inline-flex items-baseline gap-0.5"
      >
        {children}
        <ExternalLink className="size-3 shrink-0 self-center opacity-60" />
      </a>
    ),
    pre: ({ children }) => <>{children}</>,
    code: ({ className, children }) => {
      const text = String(children ?? "");
      const language = /language-([\w-]+)/.exec(className ?? "")?.[1];
      if (language || text.includes("\n")) {
        return (
          <CodeBlock
            code={text.replace(/\n$/, "")}
            language={language ?? "text"}
            labels={labels}
          />
        );
      }
      return <code>{children}</code>;
    },
    table: ({ children }) => (
      <div className="my-3 overflow-x-auto rounded-xl border">
        <table className="w-full border-collapse text-sm [&_tr:last-child_td]:border-b-0">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-b bg-muted/60 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-b px-3 py-2 align-top">{children}</td>
    ),
  };
}

export const ChatMarkdown = memo(function ChatMarkdown({
  content,
  labels,
  className,
}: {
  content: string;
  labels: CodeLabels;
  className?: string;
}): JSX.Element {
  const components = useMemo(() => buildComponents(labels), [labels]);
  return (
    <div className={className ?? "prose-chat"}>
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </Markdown>
    </div>
  );
});
