import Link from "next/link";
import { getDictionary } from "@/content";
import { site } from "@/content/site";
import { href, type Locale, type PageKey } from "@/lib/i18n";
import { Clock, Instagram, Mail, MapPin, Phone } from "../ui/icons";
import { SocialLinks } from "../ui/SocialLinks";
import { CurrentYear } from "./CurrentYear";
import { Logo } from "./Logo";

const pages: PageKey[] = ["home", "about", "services", "menus", "gallery", "quote", "contact"];

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="on-dark grain bg-wine text-ivory">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href={href(locale, "home")} aria-label={`${site.name} — ${dict.nav.home}`} className="inline-block">
            <Logo className="h-20" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">{dict.footer.tagline}</p>
          <p className="mt-8 mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blush">{dict.footer.follow}</p>
          <SocialLinks tone="dark" />
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ivory/70">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ivory">
              <Instagram size={15} /> @rhythmcatering
            </a>
            <a href={site.social.instagramGroup} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ivory">
              <Instagram size={15} /> @rhythmmgroup
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-explore" className="lg:col-span-3">
          <h2 id="footer-explore" className="text-xs font-semibold uppercase tracking-[0.2em] text-blush">
            {dict.footer.explore}
          </h2>
          <ul className="mt-5 space-y-1">
            {pages.map((page) => (
              <li key={page}>
                <Link
                  href={href(locale, page)}
                  className="inline-flex min-h-10 items-center text-ivory/80 transition-colors hover:text-ivory"
                >
                  {dict.nav[page]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blush">{dict.footer.contact}</h2>
          <address className="mt-5 space-y-4 not-italic">
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-ivory/85 hover:text-ivory"
            >
              <MapPin size={18} className="mt-0.5 shrink-0 text-blush" />
              <span>
                {site.address.street}
                <br />
                {site.address.district} / {site.address.city}
              </span>
            </a>
            <p className="flex items-center gap-3 text-ivory/85">
              <Phone size={18} className="shrink-0 text-blush" />
              <span>
                <a href={`tel:${site.phoneE164}`} className="hover:text-ivory">
                  {site.phoneDisplay}
                </a>
                {" · "}
                <a href={`tel:${site.phone2E164}`} className="hover:text-ivory">
                  {site.phone2Display}
                </a>
              </span>
            </p>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-ivory/85 hover:text-ivory">
              <Mail size={18} className="text-blush" />
              {site.email}
            </a>
            <p className="flex items-center gap-3 text-ivory/85">
              <Clock size={18} className="text-blush" />
              {dict.contact.hoursValue}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-2 py-6 pr-20 text-xs text-ivory/55 sm:flex-row sm:justify-between sm:pr-24">
          <p>
            © <CurrentYear /> {site.name}. {dict.footer.rights}
          </p>
          <a href={site.groupWebsite} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
            {dict.footer.group}
          </a>
        </div>
      </div>
    </footer>
  );
}
