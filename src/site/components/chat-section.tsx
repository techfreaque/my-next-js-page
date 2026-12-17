import { ShieldCheck } from "lucide-react";
import type { JSX } from "react";

import { ChatWidget } from "../chat/widget";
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
  return (
    <section id="chat" className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:pt-2">
          <SectionHeading
            index="04"
            label={t("chat.label")}
            title={t("chat.title")}
          >
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {t("chat.intro")}
            </p>
          </SectionHeading>
          <p className="mt-8 flex gap-3 rounded-2xl border bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-signal"
              aria-hidden
            />
            {t("chat.privacy")}
          </p>
        </div>
        <ChatWidget
          locale={locale}
          email={SITE_LINKS.email}
          labels={{
            placeholder: t("chat.placeholder"),
            send: t("chat.send"),
            stop: t("chat.stop"),
            newChat: t("chat.newChat"),
            deleteChat: t("chat.deleteChat"),
            savedChats: t("chat.savedChats"),
            untitled: t("chat.untitled"),
            you: t("chat.you"),
            assistant: t("chat.assistant"),
            writing: t("chat.writing"),
            emailInstead: t("chat.emailInstead"),
            upstreamError: t("chat.errors.upstream"),
            suggestions: [
              t("chat.suggestions.pcvisit"),
              t("chat.suggestions.nextVibe"),
              t("chat.suggestions.agents"),
              t("chat.suggestions.start"),
            ],
          }}
        />
      </div>
    </section>
  );
}
