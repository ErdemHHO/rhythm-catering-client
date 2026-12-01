export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type PageKey = "home" | "about" | "services" | "gallery" | "quote" | "contact";

/** Public URL segment of every page, per locale. */
const slugs: Record<Locale, Record<PageKey, string>> = {
  tr: {
    home: "",
    about: "hakkimizda",
    services: "hizmetler",
    gallery: "galeri",
    quote: "teklif-al",
    contact: "iletisim",
  },
  en: {
    home: "",
    about: "about",
    services: "services",
    gallery: "gallery",
    quote: "quote",
    contact: "contact",
  },
};

export const pageKeys = Object.keys(slugs.tr) as PageKey[];

export function href(locale: Locale, page: PageKey): string {
  const slug = slugs[locale][page];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

/** Resolve the page key from a public pathname such as `/tr/hakkimizda`. */
export function pageKeyFromPath(pathname: string): PageKey {
  const [, locale, slug = ""] = pathname.split("/");
  if (!hasLocale(locale ?? "")) return "home";
  const match = pageKeys.find((key) => slugs[locale as Locale][key] === slug);
  return match ?? "home";
}

export const ogLocale: Record<Locale, string> = { tr: "tr_TR", en: "en_US" };
