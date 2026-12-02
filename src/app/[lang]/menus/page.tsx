import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/CtaBand";
import { MenuTabs } from "@/components/menus/MenuTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/content";
import { getMenus } from "@/content/menus";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema, menusSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/menus">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "menus") : {};
}

export default async function MenusPage({ params }: PageProps<"/[lang]/menus">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { menus } = dict;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "menus")} />
      <JsonLd data={menusSchema(lang)} />
      <PageHero
        eyebrow={menus.eyebrow}
        title={menus.title}
        lead={menus.lead}
        photo="dessertStands"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />
      <section aria-label={menus.eyebrow} className="container-x py-20 md:py-28">
        <MenuTabs menus={getMenus(lang)} label={menus.tabsLabel} />
      </section>
      <CtaBand
        title={menus.customTitle}
        text={menus.customText}
        primary={{ label: dict.common.getQuote, href: href(lang, "quote") }}
        whatsappLabel={dict.common.whatsapp}
      />
    </>
  );
}
