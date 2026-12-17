import { Mail } from "lucide-react";
import type { JSX } from "react";

import type { SiteT } from "../i18n";
import { SITE_LINKS } from "../links";
import { GithubIcon, LinkedinIcon } from "./brand-icons";

// Pages are prerendered at build time, so the year is the build year.
const PAGE_YEAR = new Date().getFullYear();

export function SiteFooter({ t }: { t: SiteT }): JSX.Element {
  const contacts = [
    {
      href: `mailto:${SITE_LINKS.email}`,
      label: SITE_LINKS.email,
      icon: Mail,
    },
    { href: SITE_LINKS.github, label: "GitHub", icon: GithubIcon },
    { href: SITE_LINKS.linkedIn, label: "LinkedIn", icon: LinkedinIcon },
  ];
  return (
    <footer className="border-t bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {t("footer.contact")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {contacts.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener me" }
                    : {})}
                  className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm transition-colors hover:border-signal/60"
                >
                  <Icon className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-md text-sm text-muted-foreground md:text-right">
          <p>{t("footer.builtWith")}</p>
          <p className="mt-2 font-mono text-xs">
            {t("footer.rights", { year: PAGE_YEAR })}
          </p>
        </div>
      </div>
    </footer>
  );
}
