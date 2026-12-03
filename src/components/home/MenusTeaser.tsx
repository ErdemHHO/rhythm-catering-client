import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/content";
import { getMenus } from "@/content/menus";
import { photos } from "@/content/photos";
import { href, type Locale } from "@/lib/i18n";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { ButtonLink } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";

/** Home page teaser listing every trade fair menu with a deep link to its tab. */
export function MenusTeaser({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);
  const menusHref = href(locale, "menus");

  return (
    <section aria-labelledby="menus-title" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading id="menus-title" eyebrow={home.menusEyebrow} title={home.menusTitle}>
            <p>{home.menusText}</p>
          </SectionHeading>
          <Reveal delay={0.1} className="mt-10">
            <ButtonLink href={menusHref}>{home.menusCta}</ButtonLink>
          </Reveal>
        </div>
        <Stagger as="ol" className="divide-y divide-line border-y border-line lg:col-span-7">
          {getMenus(locale).map((menu, i) => (
            <StaggerItem as="li" key={menu.id}>
              <Link
                href={`${menusHref}#${menu.id}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 md:gap-8 md:py-7"
              >
                <span className="font-serif text-lg text-bordo/50 italic">0{i + 1}</span>
                <span>
                  <span className="display block text-3xl transition-colors group-hover:text-bordo md:text-4xl">{menu.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-stone">{menu.tagline}</span>
                </span>
                <span className="relative hidden h-20 w-16 overflow-hidden rounded-xl sm:block">
                  <Image
                    src={photos[menu.photo]}
                    alt={menu.photoAlt}
                    fill
                    sizes="4rem"
                    className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-110"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
