import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { LocationCard } from "@/components/contact/LocationCard";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { getDictionary } from "@/content";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema, contactPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "contact") : {};
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { contact } = dict;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "contact")} />
      <JsonLd data={contactPageSchema(lang)} />
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        lead={contact.lead}
        photo="canapeTiers"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />

      <section aria-label={contact.eyebrow} className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <ContactChannels locale={lang} />

          <Reveal delay={0.2} className="mt-10">
            <h2 className="eyebrow text-bordo">{contact.social}</h2>
            <SocialLinks className="mt-5" />
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="rounded-[1.25rem] border border-line bg-ivory/60 p-6 sm:p-10">
            <h2 className="display text-4xl md:text-5xl">{contact.formTitle}</h2>
            <p className="mt-3 mb-10 text-stone">{contact.formText}</p>
            <ContactForm form={dict.form} locale={lang} />
          </div>
        </Reveal>
      </section>

      <LocationCard locale={lang} />
    </>
  );
}
