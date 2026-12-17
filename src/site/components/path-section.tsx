import type { JSX } from "react";

import type { SiteT } from "../i18n";
import { SectionHeading } from "./section-heading";

const JOBS = [
  "pcvisit",
  "founder",
  "sovendus",
  "freelance",
  "samsung",
  "netsepp",
  "expertService",
] as const;

const EDUCATION = ["apprenticeship", "military", "school"] as const;

export function PathSection({ t }: { t: SiteT }): JSX.Element {
  return (
    <section id="path" className="border-t bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          index="03"
          label={t("path.label")}
          title={t("path.title")}
        >
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {t("path.intro")}
          </p>
        </SectionHeading>
        <ol className="mt-12 border-l md:ml-40">
          {JOBS.map((job, position) => (
            <li key={job} className="relative pb-10 pl-6 last:pb-0 md:pl-8">
              <span
                className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full border-2 border-background ${
                  position === 0 ? "bg-signal" : "bg-muted-foreground/50"
                }`}
                aria-hidden
              />
              <p className="font-mono text-xs text-muted-foreground md:absolute md:-left-40 md:top-1 md:w-32 md:text-right">
                {t(`path.jobs.${job}.period`)}
              </p>
              <h3 className="mt-1 font-semibold tracking-tight md:mt-0">
                {t(`path.jobs.${job}.role`)}
                <span className="font-normal text-muted-foreground before:mx-1.5 before:content-['·']">
                  {t(`path.jobs.${job}.org`)}
                </span>
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                {t(`path.jobs.${job}.body`)}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-16 md:ml-40">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {t("path.education.title")}
          </h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {EDUCATION.map((entry) => (
              <li key={entry} className="rounded-2xl border bg-card p-5">
                <p className="font-mono text-xs text-muted-foreground">
                  {t(`path.education.${entry}.period`)}
                </p>
                <p className="mt-2 font-semibold tracking-tight">
                  {t(`path.education.${entry}.title`)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t(`path.education.${entry}.org`)}
                </p>
                {entry === "apprenticeship" ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t("path.education.apprenticeship.body")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
