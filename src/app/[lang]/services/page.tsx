import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/home/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowRight } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/content";
import { photos } from "@/content/photos";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema, servicesSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "services") : {};
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { services } = dict;
  const quoteHref = href(lang, "quote");

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "services")} />
      <JsonLd data={servicesSchema(lang)} />
      <PageHero
        eyebrow={services.eyebrow}
        title={services.title}
        lead={services.lead}
        photo="buffet"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />

      <div className="container-x grid gap-16 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        {/* Sticky index (desktop) */}
        <nav aria-label={services.indexLabel} className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 space-y-1 border-l border-line">
            {services.items.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-5 text-sm text-stone transition-colors hover:border-bordo hover:text-bordo"
                >
                  <span className="w-5 tabular-nums text-bordo/50">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol className="space-y-20 md:space-y-28 lg:col-span-9">
          {services.items.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-28">
              <Reveal as="article" className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className={`group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] ${i % 2 ? "md:order-2" : ""}`}>
                  <Image
                    src={photos[s.photo]}
                    alt={s.title}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 36vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
                  />
                </div>
                <div>
                  <span aria-hidden="true" className="font-serif text-6xl text-bordo/25 italic">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display mt-4 text-4xl md:text-5xl">{s.title}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-stone">{s.description}</p>
                  <Link
                    href={quoteHref}
                    className="group/link mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-semibold tracking-[0.14em] text-bordo uppercase"
                  >
                    <span className="border-b border-bordo/30 pb-1 transition-colors group-hover/link:border-bordo">
                      {dict.common.getQuote}
                    </span>
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <CtaBand
        title={dict.home.ctaTitle}
        text={dict.home.ctaText}
        primary={{ label: dict.common.getQuote, href: quoteHref }}
        whatsappLabel={dict.common.whatsapp}
      />
    </>
  );
}
