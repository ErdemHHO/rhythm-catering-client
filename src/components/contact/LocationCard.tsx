import { getDictionary } from "@/content";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { Reveal } from "../motion/Reveal";
import { ArrowUpRight } from "../ui/icons";

/** Office address with a directions link and a lazily loaded Google Map. */
export function LocationCard({ locale }: { locale: Locale }) {
  const { contact } = getDictionary(locale);

  return (
    <section aria-label={contact.address} className="container-x pb-24 md:pb-32">
      <Reveal className="grid overflow-hidden rounded-[1.25rem] border border-line bg-ivory lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 p-8 md:p-12 lg:col-span-4">
          <div>
            <h2 className="eyebrow text-bordo">{contact.address}</h2>
            <address className="display mt-6 text-3xl not-italic md:text-4xl">
              {site.address.street}
              <br />
              {site.address.district} / {site.address.city}
            </address>
          </div>
          <a
            href={site.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-[0.14em] text-bordo uppercase"
          >
            <span className="border-b border-bordo/30 pb-1 group-hover:border-bordo">{contact.directions}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="relative min-h-80 lg:col-span-8">
          <iframe
            title={contact.mapTitle}
            src={site.address.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
          />
        </div>
      </Reveal>
    </section>
  );
}
