import { getDictionary } from "@/content";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { ArrowUpRight } from "../ui/icons";
import { SectionHeading } from "../ui/SectionHeading";

/** About page: Rhythm Group introduction and the group's service lines. */
export function GroupSection({ locale }: { locale: Locale }) {
  const { about } = getDictionary(locale);

  return (
    <section aria-labelledby="group-title" className="bg-ivory py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <SectionHeading id="group-title" eyebrow={about.groupEyebrow} title={about.groupTitle}>
            <p>{about.groupText}</p>
          </SectionHeading>
          <Reveal delay={0.1} className="mt-8">
            <a
              href={site.groupWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-[0.14em] text-bordo uppercase"
            >
              <span className="border-b border-bordo/30 pb-1 group-hover:border-bordo">{about.groupLink}</span>
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
        <Stagger as="ul" className="grid content-center gap-3 sm:grid-cols-2 lg:col-span-6">
          {about.groupServices.map((service, i) => (
            <StaggerItem
              as="li"
              key={service}
              className="flex items-center gap-4 rounded-2xl border border-line bg-cream px-5 py-5 transition-colors duration-300 hover:border-bordo/40"
            >
              <span className="font-serif text-2xl text-bordo/40 italic">0{i + 1}</span>
              <span className="font-medium text-ink">{service}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
