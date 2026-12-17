import type { MetadataRoute } from "next";

import { SITE_LOCALES } from "@/site/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_LOCALES.map((locale) => ({
    url: `https://max.a42.ch/${locale}`,
    changeFrequency: "monthly",
    priority: locale === "en-GLOBAL" ? 1 : 0.8,
  }));
}
