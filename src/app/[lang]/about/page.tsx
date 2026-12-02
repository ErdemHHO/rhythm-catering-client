import type { Metadata } from "next";
import { GroupSection } from "@/components/about/GroupSection";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/CtaBand";
import { ParallaxImage } from "@/components/home/ParallaxImage";
import { References } from "@/components/home/References";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Check } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary } from "@/content";
import { photos } from "@/content/photos";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "about") : {};
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { about } = dict;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "about")} />
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        lead={about.lead}
        photo="dessertCups"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />

      {/* Story */}
      <section aria-label={about.eyebrow} className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <ParallaxImage
              src={photos.brandedDessert}
              alt={lang === "tr" ? "Lavanta aranjmanı eşliğinde Rhythm Catering logolu tatlı sunumu" : "Rhythm Catering branded desserts served beside a lavender arrangement"}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] rounded-[1.25rem]"
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-7">
            <Stagger className="space-y-6 text-lg leading-relaxed text-stone">
              {about.story.map((p) => (
                <StaggerItem as="p" key={p.slice(0, 24)}>
                  {p}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal as="blockquote" delay={0.15} className="mt-12 border-l-2 border-bordo pl-6 md:pl-8">
              <p className="display text-3xl text-bordo italic md:text-[2.6rem] md:leading-[1.1]">“{about.quote}”</p>
            </Reveal>
          </div>
        </div>
      </section>

      <GroupSection locale={lang} />

      {/* Vision & mission */}
      <section aria-label={`${about.visionTitle} & ${about.missionTitle}`} className="on-dark grain bg-wine py-24 text-ivory md:py-32">
        <Stagger className="container-x grid gap-px overflow-hidden rounded-[1.25rem] bg-ivory/10 md:grid-cols-2" stagger={0.15}>
          {[
            { title: about.visionTitle, text: about.vision },
            { title: about.missionTitle, text: about.mission },
          ].map((block) => (
            <StaggerItem as="article" key={block.title} className="bg-wine p-8 md:p-14">
              <h2 className="eyebrow text-blush">{block.title}</h2>
              <p className="display mt-8 text-[1.75rem] leading-[1.2] md:text-[2.2rem]">{block.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Difference + audience */}
      <section aria-labelledby="difference-title" className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading id="difference-title" eyebrow={about.differenceEyebrow} title={about.differenceTitle} />
          <Stagger as="ul" className="mt-14 grid gap-4 md:grid-cols-3">
            {about.difference.map((d, i) => (
              <StaggerItem
                as="li"
                key={d.title}
                className="group rounded-[1.25rem] border border-line bg-ivory p-8 transition-colors duration-500 hover:border-bordo md:p-10"
              >
                <span className="font-serif text-5xl text-bordo/30 italic transition-colors group-hover:text-bordo">0{i + 1}</span>
                <h3 className="display mt-6 text-3xl">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{d.text}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-24 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="display text-4xl md:text-5xl">{about.audienceTitle}</h2>
            </Reveal>
            <Stagger as="ul" className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8" stagger={0.05}>
              {about.audience.map((a) => (
                <StaggerItem as="li" key={a} className="flex items-center gap-4 border-b border-line py-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bordo/10 text-bordo">
                    <Check size={15} />
                  </span>
                  <span className="text-ink">{a}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section aria-labelledby="refs-title" className="bg-ivory py-24 md:py-32">
        <div className="container-x">
          <SectionHeading id="refs-title" eyebrow={dict.home.referencesEyebrow} title={dict.home.referencesTitle} align="center" />
          <div className="mt-14">
            <References />
          </div>
        </div>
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
