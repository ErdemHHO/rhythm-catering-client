import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Clock, Mail, Phone, WhatsApp } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { getDictionary } from "@/content";
import { site } from "@/content/site";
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

  const channels = [
    { label: contact.phone, value: site.phoneDisplay, href: `tel:${site.phoneE164}`, Icon: Phone },
    { label: contact.email, value: site.email, href: `mailto:${site.email}`, Icon: Mail },
    { label: "WhatsApp", value: dict.common.whatsapp, href: site.whatsapp, Icon: WhatsApp, external: true },
    { label: contact.hours, value: contact.hoursValue, Icon: Clock },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "contact")} />
      <JsonLd data={contactPageSchema(lang)} />
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        lead={contact.lead}
        photo="terrace"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />

      <section aria-label={contact.eyebrow} className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ label, value, href: link, Icon, external }) => {
              const inner = (
                <>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bordo/10 text-bordo transition-colors duration-300 group-hover:bg-bordo group-hover:text-ivory">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-[0.16em] text-stone uppercase">{label}</span>
                    <span className="mt-1 block font-serif text-xl break-all text-ink sm:text-2xl">{value}</span>
                  </span>
                </>
              );
              const cls =
                "group flex items-center gap-5 rounded-[1.25rem] border border-line bg-ivory p-5 transition-[border-color,transform] duration-300";
              return (
                <StaggerItem as="li" key={label}>
                  {link ? (
                    <a
                      href={link}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${cls} hover:-translate-y-0.5 hover:border-bordo`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>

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
    </>
  );
}
