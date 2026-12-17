import { Check, Languages } from "lucide-react";
import { Link } from "next-vibe/ui/components/link";
import type { JSX } from "react";

import { SITE_LOCALE_NAMES, SITE_LOCALES, type SiteLocale } from "../locales";

/** No-JS language menu: a native disclosure with one link per locale. */
export function LanguageMenu({
  locale,
  label,
}: {
  locale: SiteLocale;
  label: string;
}): JSX.Element {
  return (
    <details className="group relative">
      <summary
        className="flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 text-sm font-medium text-foreground hover:bg-accent [&::-webkit-details-marker]:hidden"
        title={label}
      >
        <Languages className="size-4" aria-hidden />
        <span className="sr-only">{label}: </span>
        <span>{locale.slice(0, 2).toUpperCase()}</span>
      </summary>
      <ul className="absolute right-0 z-50 mt-2 w-44 rounded-xl border bg-card p-1.5 shadow-lg">
        {SITE_LOCALES.map((option) => (
          <li key={option}>
            <Link
              href={`/${option}`}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-accent"
            >
              <span lang={option.slice(0, 2)}>{SITE_LOCALE_NAMES[option]}</span>
              {option === locale ? (
                <Check className="size-4 text-signal" aria-hidden />
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
