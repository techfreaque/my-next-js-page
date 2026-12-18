import { ShieldCheck } from "lucide-react";
import type { JSX } from "react";

import { type ChatWidgetLabels, ChatWidget } from "../chat/widget";
import type { SiteT } from "../i18n";
import { SITE_LINKS } from "../links";
import type { SiteLocale } from "../locales";
import { SectionHeading } from "./section-heading";

export function ChatSection({
  locale,
  t,
}: {
  locale: SiteLocale;
  t: SiteT;
}): JSX.Element {
  const labels: ChatWidgetLabels = {
    placeholder: t("chat.placeholder"),
    send: t("chat.send"),
    stop: t("chat.stop"),
    newChat: t("chat.newChat"),
    deleteChat: t("chat.deleteChat"),
    chats: t("chat.chats"),
    showChats: t("chat.showChats"),
    hideChats: t("chat.hideChats"),
    noChats: t("chat.noChats"),
    untitled: t("chat.untitled"),
    you: t("chat.you"),
    assistant: t("chat.assistant"),
    assistantName: t("chat.assistantName"),
    greeting: t("chat.greeting"),
    greetingBody: t("chat.greetingBody"),
    writing: t("chat.writing"),
    thinking: t("chat.thinking"),
    thoughtFor: t("chat.thoughtFor"),
    copy: t("chat.copy"),
    copied: t("chat.copied"),
    retry: t("chat.retry"),
    edit: t("chat.edit"),
    save: t("chat.save"),
    cancel: t("chat.cancel"),
    stopped: t("chat.stopped"),
    stoppedEmpty: t("chat.stoppedEmpty"),
    cutOff: t("chat.cutOff"),
    interrupted: t("chat.interrupted"),
    composerHint: t("chat.composerHint"),
    emailInstead: t("chat.emailInstead"),
    stalled: t("chat.errors.stalled"),
    upstreamError: t("chat.errors.upstream"),
    suggestions: [
      t("chat.suggestions.pcvisit"),
      t("chat.suggestions.nextVibe"),
      t("chat.suggestions.agents"),
      t("chat.suggestions.start"),
    ],
  };
  return (
    <section id="chat" className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
          <SectionHeading
            index="04"
            label={t("chat.label")}
            title={t("chat.title")}
          >
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {t("chat.intro")}
            </p>
          </SectionHeading>
          <p className="flex gap-3 rounded-2xl border bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-signal"
              aria-hidden
            />
            {t("chat.privacy")}
          </p>
        </div>
        <div className="mt-10">
          <ChatWidget
            locale={locale}
            email={SITE_LINKS.email}
            labels={labels}
          />
        </div>
      </div>
    </section>
  );
}
