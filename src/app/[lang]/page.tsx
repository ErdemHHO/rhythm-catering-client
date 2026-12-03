import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { MenusTeaser } from "@/components/home/MenusTeaser";
import { ParallaxImage } from "@/components/home/ParallaxImage";
import { Faq } from "@/components/home/Faq";
import { Venues } from "@/components/home/Venues";
import { Pillars } from "@/components/home/Pillars";
import { Process } from "@/components/home/Process";
import { References } from "@/components/home/References";
import { ServiceCard } from "@/components/home/ServiceCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary } from "@/content";
import { photos } from "@/content/photos";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const FEATURED = [0, 3, 5, 6, 13];
const GALLERY = [4, 1, 7, 10];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "home") : {};
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { home } = dict;
  const servicesHref = href(lang, "services");

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "home")} />

      <Hero
        eyebrow={home.eyebrow}
        title={home.title}
        lead={home.lead}
        primary={{ label: dict.common.getQuote, href: href(lang, "quote") }}
        secondary={{ label: dict.common.ourServices, href: servicesHref }}
        scrollLabel={home.scroll}
        heroAlt={home.heroAlt}
      />

      <Marquee items={home.marquee} />

      {/* Intro */}
      <section id="intro" aria-labelledby="intro-title" className="py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6 lg:pt-10">
            <SectionHeading id="intro-title" eyebrow={home.introEyebrow} title={home.introTitle}>
              <p>{home.introText}</p>
            </SectionHeading>
            <Reveal delay={0.1} className="mt-10">
              <ButtonLink href={href(lang, "about")} variant="outline">
                {dict.nav.about}
              </ButtonLink>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6">
            <ParallaxImage
              src={photos.holidayBuffet}
              alt={dict.gallery.items[5].alt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] rounded-[1.25rem] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <Reveal
              delay={0.2}
              className="absolute -bottom-10 -left-4 hidden w-56 overflow-hidden rounded-2xl border-[6px] border-cream shadow-2xl sm:block md:-left-10 md:w-64"
            >
              <div className="relative aspect-square">
                <Image src={photos.coffee} alt={dict.gallery.items[9].alt} fill placeholder="blur" sizes="16rem" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-24 lg:mt-32">
          <Pillars pillars={home.pillars} />
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="services-title" eyebrow={home.servicesEyebrow} title={home.servicesTitle}>
              <p>{home.servicesText}</p>
            </SectionHeading>
            <Reveal className="shrink-0">
              <ButtonLink href={servicesHref} variant="outline">
                {dict.common.allServices}
              </ButtonLink>
            </Reveal>
          </div>

          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {FEATURED.map((idx, i) => {
              const s = dict.services.items[idx];
              return (
                <StaggerItem key={s.id} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
                  <ServiceCard
                    index={idx + 1}
                    title={s.title}
                    description={s.description}
                    photo={s.photo}
                    href={`${servicesHref}#${s.id}`}
                    large={i === 0}
                    className="h-full"
                  />
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Fair venues */}
      <section aria-labelledby="venues-title" className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading id="venues-title" eyebrow={home.venuesEyebrow} title={home.venuesTitle}>
            <p>{home.venuesLead}</p>
          </SectionHeading>
          <Venues venues={home.venues} />
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="on-dark grain bg-wine py-24 text-ivory md:py-32">
        <div className="container-x">
          <SectionHeading id="process-title" eyebrow={home.processEyebrow} title={home.processTitle} tone="dark" />
          <Process steps={home.process} />
        </div>
      </section>

      <MenusTeaser locale={lang} />

      {/* References */}
      <section aria-labelledby="refs-title" className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <SectionHeading id="refs-title" eyebrow={home.referencesEyebrow} title={home.referencesTitle} align="center" />
          <div className="mt-14">
            <References />
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section aria-labelledby="gallery-title" className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="gallery-title" eyebrow={home.galleryEyebrow} title={home.galleryTitle} />
            <Reveal className="shrink-0">
              <ButtonLink href={href(lang, "gallery")} variant="outline">
                {home.galleryCta}
              </ButtonLink>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {GALLERY.map((idx, i) => {
              const item = dict.gallery.items[idx];
              return (
                <StaggerItem
                  key={item.photo}
                  as="figure"
                  className={`relative overflow-hidden rounded-2xl ${i % 2 ? "aspect-[3/4] md:mt-16" : "aspect-[3/4]"}`}
                >
                  <Image
                    src={photos[item.photo]}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-luxe hover:scale-105"
                  />
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-ivory py-24 md:py-32">
        <div className="container-x max-w-5xl">
          <SectionHeading id="faq-title" eyebrow={home.faqEyebrow} title={home.faqTitle} />
          <Faq items={home.faq} />
        </div>
      </section>

      <CtaBand
        title={home.ctaTitle}
        text={home.ctaText}
        primary={{ label: dict.common.getQuote, href: href(lang, "quote") }}
        whatsappLabel={dict.common.whatsapp}
      />
    </>
  );
}
