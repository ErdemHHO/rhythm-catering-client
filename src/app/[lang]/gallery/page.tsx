import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/home/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/content";
import { photos } from "@/content/photos";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "gallery") : {};
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { gallery } = dict;

  const imageGallery = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: dict.meta.pages.gallery.title,
    url: absoluteUrl(href(lang, "gallery")),
    image: gallery.items.map((item) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(photos[item.photo].src),
      description: item.alt,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "gallery")} />
      <JsonLd data={imageGallery} />
      <PageHero
        eyebrow={gallery.eyebrow}
        title={gallery.title}
        lead={gallery.lead}
        photo="cocktails"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />
      <section aria-label={gallery.eyebrow} className="container-x py-20 md:py-28">
        <GalleryGrid
          items={gallery.items}
          labels={{ open: gallery.open, close: gallery.close, previous: gallery.previous, next: gallery.next }}
        />
      </section>
      <CtaBand
        title={dict.home.ctaTitle}
        text={dict.home.ctaText}
        primary={{ label: dict.common.getQuote, href: href(lang, "quote") }}
        whatsappLabel={dict.common.whatsapp}
      />
    </>
  );
}
