import { ArrowDown, Mail } from "lucide-react";
import { buttonVariants } from "next-vibe/ui/components/button";
import type { JSX } from "react";

import type { SiteT } from "../i18n";
import { SITE_LINKS } from "../links";

const PHOTO_SRCSET =
  "/images/max-lake-480.webp 480w, /images/max-lake-720.webp 720w";
const PHOTO_SIZES = "(min-width: 768px) 30vw, 20rem";

export function Hero({ t }: { t: SiteT }): JSX.Element {
  const facts = [
    t("hero.facts.since"),
    t("hero.facts.place"),
    t("hero.facts.openSource"),
  ];
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 md:grid-cols-[1.35fr_0.65fr] md:pb-28 md:pt-20"
    >
      <div>
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-signal" />
          </span>
          {t("hero.kicker")}
        </p>
        <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
          {t("hero.title")}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {t("hero.lead")}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#chat"
            className={buttonVariants({
              size: "lg",
              className: "rounded-full px-6",
            })}
          >
            {t("hero.ctaChat")}
            <ArrowDown />
          </a>
          <a
            href={`mailto:${SITE_LINKS.email}`}
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "rounded-full px-6",
            })}
          >
            <Mail />
            {t("hero.ctaEmail")}
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
          {facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-muted-foreground/60" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
      <figure className="relative mx-auto w-full max-w-[17rem] sm:max-w-[20rem] md:max-w-none">
        <div
          className="absolute -inset-3 -z-10 rotate-2 rounded-[2.25rem] bg-signal/15"
          aria-hidden
        />
        {/* Pre-sized WebP files: no image optimizer needed at runtime. */}
        {/* oxlint-disable-next-line nextjs/no-img-element -- static srcset, no optimizer in the slim image */}
        <img
          src="/images/max-lake-720.webp"
          srcSet={PHOTO_SRCSET}
          sizes={PHOTO_SIZES}
          width={720}
          height={960}
          alt={t("hero.photoAlt")}
          className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-xl ring-1 ring-border"
          fetchPriority="high"
        />
      </figure>
    </section>
  );
}
