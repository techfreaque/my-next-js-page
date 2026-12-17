import { ArrowUpRight } from "lucide-react";
import type { JSX } from "react";

import type { SiteT } from "../i18n";
import { SITE_LINKS } from "../links";
import { SectionHeading } from "./section-heading";

const PROJECTS = [
  { key: "nextVibe", href: SITE_LINKS.nextVibe, featured: true },
  { key: "unbottled", href: SITE_LINKS.unbottled, featured: true },
  { key: "checker", href: SITE_LINKS.checker, featured: false },
  { key: "octane", href: SITE_LINKS.octane, featured: false },
] as const;

export function ProjectsSection({ t }: { t: SiteT }): JSX.Element {
  return (
    <section id="projects" className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          index="02"
          label={t("projects.label")}
          title={t("projects.title")}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <a
              key={project.key}
              href={project.href}
              target="_blank"
              rel="noopener"
              className={`group flex flex-col rounded-2xl border p-6 transition-colors hover:border-signal/60 sm:p-7 ${
                project.featured ? "bg-card" : "bg-card/40"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    className={`font-semibold tracking-tight ${project.featured ? "text-2xl" : "text-xl"}`}
                  >
                    {t(`projects.${project.key}.name`)}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(`projects.${project.key}.tagline`)}
                  </p>
                </div>
                <ArrowUpRight
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                  aria-hidden
                />
              </div>
              <p className="mt-5 flex-1 leading-relaxed text-muted-foreground">
                {t(`projects.${project.key}.body`)}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 font-mono text-xs">
                <span className="text-muted-foreground">
                  {t(`projects.${project.key}.meta`)}
                </span>
                <span className="text-foreground group-hover:text-signal">
                  {t(`projects.${project.key}.link`)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
