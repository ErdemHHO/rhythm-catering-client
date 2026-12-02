import { getDictionary } from "@/content";
import { getMenus } from "@/content/menus";
import { site, siteUrl } from "@/content/site";
import { href, type Locale, type PageKey } from "./i18n";
import { absoluteUrl } from "./seo";

const orgId = `${siteUrl}/#organization`;

/** Topics the business is known for, matching services described on the site. */
const expertise: Record<Locale, string[]> = {
  tr: ["Fuar catering", "Kurumsal catering", "Kurumsal yemek", "Kurumsal etkinlik catering", "Fuar ikramlıkları", "Stant catering"],
  en: ["Trade fair catering", "Corporate catering", "Corporate meals", "Corporate event catering", "Trade fair hospitality", "Stand catering"],
};

/** Site-wide structured data: the catering business and the website. */
export function organizationSchema(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "FoodEstablishment"],
        "@id": orgId,
        name: site.name,
        alternateName: ["Rhythm Catering İstanbul", "Rhythm Group Catering"],
        legalName: site.legalName,
        url: absoluteUrl(href(locale, "home")),
        logo: absoluteUrl("/brand/logo-bordo.png"),
        image: absoluteUrl(`/${locale}/opengraph-image`),
        description: dict.meta.siteDescription,
        telephone: site.phoneE164,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.district,
          addressRegion: site.address.city,
          addressCountry: site.address.country,
        },
        hasMap: site.address.mapsUrl,
        hasMenu: absoluteUrl(href(locale, "menus")),
        parentOrganization: { "@type": "Organization", name: site.legalName, url: site.groupWebsite },
        servesCuisine: ["Catering", "Finger food", "Buffet"],
        areaServed: [
          { "@type": "City", name: "İstanbul" },
          { "@type": "Country", name: "Türkiye" },
        ],
        knowsAbout: expertise[locale],
        knowsLanguage: ["tr", "en"],
        sameAs: [...Object.values(site.social), site.groupWebsite],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneE164,
          email: site.email,
          contactType: "customer service",
          availableLanguage: ["Turkish", "English"],
          hoursAvailable: "Mo-Su 00:00-23:59",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        alternateName: "Rhythm Catering İstanbul",
        inLanguage: locale,
        publisher: { "@id": orgId },
      },
    ],
  };
}

export function breadcrumbSchema(locale: Locale, page: PageKey) {
  const dict = getDictionary(locale);
  const items = [{ name: dict.common.home, url: absoluteUrl(href(locale, "home")) }];
  if (page !== "home") items.push({ name: dict.nav[page], url: absoluteUrl(href(locale, page)) });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function servicesSchema(locale: Locale) {
  const dict = getDictionary(locale);
  const pageUrl = absoluteUrl(href(locale, "services"));
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: dict.services.title,
    url: pageUrl,
    itemListElement: dict.services.items.map((s, i) => ({
      "@type": "Offer",
      position: i + 1,
      itemOffered: {
        "@type": "Service",
        "@id": `${pageUrl}#${s.id}`,
        name: s.title,
        description: s.description,
        serviceType: "Catering",
        provider: { "@id": orgId },
        areaServed: { "@type": "Country", name: "Türkiye" },
      },
    })),
  };
}

/** Trade fair menus as schema.org Menu objects. */
export function menusSchema(locale: Locale) {
  const pageUrl = absoluteUrl(href(locale, "menus"));
  return {
    "@context": "https://schema.org",
    "@graph": getMenus(locale).map((menu) => ({
      "@type": "Menu",
      "@id": `${pageUrl}#${menu.id}`,
      name: `${menu.name} — Rhythm Catering`,
      description: menu.tagline,
      inLanguage: locale,
      publisher: { "@id": orgId },
      hasMenuSection: menu.sections.map((section) => ({
        "@type": "MenuSection",
        name: section.title,
        hasMenuItem: section.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          ...(item.note ? { description: item.note } : {}),
        })),
      })),
    })),
  };
}

export function contactPageSchema(locale: Locale) {
  const { title, description } = getDictionary(locale).meta.pages.contact;
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: title,
    description,
    url: absoluteUrl(href(locale, "contact")),
    about: { "@id": orgId },
  };
}
