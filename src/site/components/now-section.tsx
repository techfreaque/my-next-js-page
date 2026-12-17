import { ArrowUpRight } from "lucide-react";
import type { JSX } from "react";

import type { SiteT } from "../i18n";
import { SITE_LINKS } from "../links";
import { SectionHeading } from "./section-heading";

const ITEMS = ["cli", "website", "dashboard", "pipelines", "agents"] as const;

export function NowSection({ t }: { t: SiteT }): JSX.Element {
  return (
    <section id="now" className="border-t bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          index="01"
          label={t("now.label")}
          title={t("now.title")}
        >
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <span>{t("now.period")}</span>
            <span aria-hidden>/</span>
            <a
              href={SITE_LINKS.pcvisit}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 text-foreground underline decoration-signal underline-offset-4"
            >
              pcvisit.de
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {t("now.intro")}
          </p>
        </SectionHeading>
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {ITEMS.map((item, position) => (
            <li
              key={item}
              className={`rounded-2xl border bg-card p-6 sm:p-7 ${
                item === "agents"
                  ? "border-signal/40 md:col-span-2 md:flex md:items-start md:gap-10"
                  : ""
              }`}
            >
              <span className="font-mono text-xs text-signal">
                {String(position + 1).padStart(2, "0")}
              </span>
              <div className={item === "agents" ? "md:flex-1" : ""}>
                <h3
                  className={`mt-3 text-lg font-semibold tracking-tight ${item === "agents" ? "md:mt-0" : ""}`}
                >
                  {t(`now.items.${item}.title`)}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t(`now.items.${item}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
