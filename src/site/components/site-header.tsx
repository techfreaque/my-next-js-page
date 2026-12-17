import type { JSX } from "react";

import type { SiteT } from "../i18n";
import type { SiteLocale } from "../locales";
import { LanguageMenu } from "./language-menu";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({
  locale,
  t,
}: {
  locale: SiteLocale;
  t: SiteT;
}): JSX.Element {
  const links = [
    { href: "#now", label: t("nav.now") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#path", label: t("nav.path") },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
      >
        {t("nav.skip")}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5 sm:px-8">
        <a
          href="#top"
          className="mr-auto flex items-center gap-2 text-[0.95rem] font-semibold tracking-tight"
        >
          <span className="size-2 rounded-full bg-signal" aria-hidden />
          {t("nav.name")}
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#chat"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("nav.chat")}
        </a>
        <LanguageMenu locale={locale} label={t("nav.language")} />
        <ThemeToggle label={t("nav.themeToggle")} />
      </div>
    </header>
  );
}
