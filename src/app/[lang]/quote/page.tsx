import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Phone } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/content";
import { site } from "@/content/site";
import { hasLocale, href } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/quote">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "quote") : {};
}

export default async function QuotePage({ params }: PageProps<"/[lang]/quote">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { quote } = dict;

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, "quote")} />
      <PageHero
        eyebrow={quote.eyebrow}
        title={quote.title}
        lead={quote.lead}
        photo="tableSetting"
        breadcrumb={{ home: dict.common.home, homeHref: href(lang, "home") }}
      />

      <section aria-label={quote.eyebrow} className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-8">
          <div className="rounded-[1.25rem] border border-line bg-ivory/60 p-6 sm:p-10">
            <QuoteForm
              form={dict.form}
              locale={lang}
              services={dict.services.items.map(({ id, title }) => ({ id, title }))}
            />
          </div>
        </Reveal>

        <aside className="space-y-6 lg:col-span-4">
          <Reveal delay={0.1} className="rounded-[1.25rem] bg-wine p-8 text-ivory on-dark">
            <h2 className="eyebrow text-blush">{quote.stepsTitle}</h2>
            <ol className="mt-8 space-y-6">
              {quote.steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blush/50 font-serif text-blush">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-ivory/85">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.2} className="rounded-[1.25rem] border border-line p-8">
            <h2 className="display text-3xl">{quote.directTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">{quote.directText}</p>
            <a
              href={`tel:${site.phoneE164}`}
              className="mt-6 flex items-center gap-3 font-serif text-2xl text-bordo hover:underline"
            >
              <Phone size={20} />
              {site.phoneDisplay}
            </a>
            <div className="mt-6">
              <ButtonLink href={site.whatsapp} external variant="outline" arrow={false}>
                {dict.common.whatsapp}
              </ButtonLink>
            </div>
          </Reveal>
        </aside>
      </section>
    </>
  );
}
