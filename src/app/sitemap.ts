import type { MetadataRoute } from "next";
import { href, locales, pageKeys } from "@/lib/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

const priority: Record<string, number> = { home: 1, services: 0.9, menus: 0.8, quote: 0.9, about: 0.7, contact: 0.7, gallery: 0.6 };

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(href(locale, page)),
      changeFrequency: "monthly" as const,
      priority: priority[page],
      alternates: { languages: languageAlternates(page) },
    })),
  );
}
