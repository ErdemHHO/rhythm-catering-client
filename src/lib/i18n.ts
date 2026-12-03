export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type PageKey = "home" | "about" | "services" | "menus" | "gallery" | "quote" | "contact";

/** Public URL segment of every page, per locale. */
const slugs: Record<Locale, Record<PageKey, string>> = {
  tr: {
    home: "",
    about: "hakkimizda",
    services: "hizmetler",
    menus: "menuler",
    gallery: "galeri",
    quote: "teklif-al",
    contact: "iletisim",
  },
  en: {
    home: "",
    about: "about",
    services: "services",
    menus: "menus",
    gallery: "gallery",
    quote: "quote",
    contact: "contact",
  },
};

export const pageKeys = Object.keys(slugs.tr) as PageKey[];

/** Public URL prefix per locale: the default locale (Turkish) has none. */
const prefix = (locale: Locale) => (locale === defaultLocale ? "" : `/${locale}`);

/** Public URL of a page, e.g. `/hakkimizda` (tr) or `/en/about` (en). */
export function href(locale: Locale, page: PageKey): string {
  const slug = slugs[locale][page];
  if (slug) return `${prefix(locale)}/${slug}`;
  return prefix(locale) || "/";
}

/** Locale of a public pathname: `/en/...` is English, everything else Turkish. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1] ?? "";
  return hasLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

/** Resolve the page key from a public pathname such as `/hakkimizda` or `/en/about`. */
export function pageKeyFromPath(pathname: string): PageKey {
  const { locale, section } = splitPath(pathname);
  return pageKeys.find((key) => slugs[locale][key] === section) ?? "home";
}

/**
 * Split a pathname into locale and page segment. Turkish pages are served
 * through rewrites, so the client may also see the internal form
 * (`/tr/services`); it is normalised to the public slug here.
 */
function splitPath(pathname: string): { locale: Locale; section: string } {
  const [, first = "", second = ""] = pathname.split("/");
  if (first === defaultLocale) {
    const key = pageKeys.find((k) => k === second);
    return { locale: defaultLocale, section: key ? slugs[defaultLocale][key] : second };
  }
  const locale = localeFromPath(pathname);
  const [, section = ""] = pathname.slice(prefix(locale).length).split("/");
  return { locale, section };
}

/** Turkish public slug for every internal route segment (used by next.config). */
export const defaultLocaleSlugs = slugs[defaultLocale];

export const ogLocale: Record<Locale, string> = { tr: "tr_TR", en: "en_US" };
