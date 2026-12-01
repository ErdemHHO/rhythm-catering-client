import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { site, siteUrl } from "@/content/site";
import { href, locales, ogLocale, type Locale, type PageKey } from "./i18n";

export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/** Localised alternates (hreflang) for a page, including x-default. */
export function languageAlternates(page: PageKey): Record<string, string> {
  const entries = locales.map((l) => [l, absoluteUrl(href(l, page))] as const);
  return { ...Object.fromEntries(entries), "x-default": absoluteUrl(href("tr", page)) };
}

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { title, description } = getDictionary(locale).meta.pages[page];
  const url = absoluteUrl(href(locale, page));
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: site.name };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
