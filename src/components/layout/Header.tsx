"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { site } from "@/content/site";
import { href, locales, pageKeyFromPath, type Locale, type PageKey } from "@/lib/i18n";
import { BookOpen, Close, FileText, Home, Image, Info, Mail, Menu, Utensils } from "../ui/icons";
import { SocialLinks } from "../ui/SocialLinks";
import { Logo } from "./Logo";

const navPages: PageKey[] = ["about", "services", "menus", "gallery", "contact"];
const mobilePages: PageKey[] = ["home", "about", "services", "menus", "gallery", "quote", "contact"];
const ease = [0.22, 1, 0.36, 1] as const;

const pageIcons: Record<PageKey, typeof Home> = {
  home: Home,
  about: Info,
  services: Utensils,
  menus: BookOpen,
  gallery: Image,
  quote: FileText,
  contact: Mail,
};

type Props = { locale: Locale; nav: Dictionary["nav"]; available: string };

export function Header({ locale, nav, available }: Props) {
  const pathname = usePathname();
  const current = pageKeyFromPath(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 320 && y > prev && !open);
  });

  const close = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  // Close the menu whenever the route changes (and when the page is hidden by Activity).
  useLayoutEffect(() => () => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const solid = scrolled && !open;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-ivory px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {nav.skip}
      </a>

      <m.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid ? "bg-cream/90 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "text-ivory"
        }`}
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease }}
      >
        <div className="container-x flex h-18 items-center justify-between gap-6 md:h-22">
          <Link
            href={href(locale, "home")}
            className="relative z-50 rounded-sm"
            aria-label={`${site.name} — ${nav.home}`}
          >
            <Logo className={`h-11 transition-colors duration-500 md:h-13 ${open ? "text-ivory" : solid ? "text-bordo" : "text-ivory"}`} />
          </Link>

          <nav aria-label={nav.primary} className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {navPages.map((page) => (
                <li key={page}>
                  <Link
                    href={href(locale, page)}
                    aria-current={current === page ? "page" : undefined}
                    className="group relative py-2 text-[0.82rem] font-semibold uppercase tracking-[0.16em]"
                  >
                    {nav[page]}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-luxe ${
                        current === page ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <LanguageSwitch locale={locale} pathname={pathname} label={nav.language} className="hidden sm:flex" />
            <m.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="hidden lg:block">
              <Link
                href={href(locale, "quote")}
                aria-current={current === "quote" ? "page" : undefined}
                className={`inline-flex h-11 items-center rounded-full px-6 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  solid ? "bg-bordo text-ivory hover:bg-bordo-deep" : "bg-ivory text-bordo hover:bg-cream"
                }`}
              >
                {nav.quote}
              </Link>
            </m.div>
            <button
              ref={menuButton}
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.close : nav.menu}
              className="relative z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-current/30 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={open ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                  className={open ? "text-ivory" : ""}
                >
                  {open ? <Close size={22} /> : <Menu size={22} />}
                </m.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={nav.primary}
            className="on-dark grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-wine text-ivory lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.45, ease } }}
            transition={{ duration: 0.6, ease }}
          >
            <nav aria-label={nav.primary} className="container-x flex flex-1 flex-col justify-center pt-24 pb-10">
              <m.ul
                className="space-y-1"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              >
                {mobilePages.map((page, i) => (
                  <m.li
                    key={page}
                    variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={href(locale, page)}
                      onClick={() => setOpen(false)}
                      aria-current={current === page ? "page" : undefined}
                      className="group flex items-center gap-4 py-1.5 font-serif text-[2.3rem] leading-tight sm:text-5xl"
                    >
                      {(() => {
                        const Icon = pageIcons[page];
                        return (
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blush/30 text-blush transition-colors group-hover:bg-blush group-hover:text-wine">
                            <Icon size={18} />
                          </span>
                        );
                      })()}
                      <span className={current === page ? "italic text-blush" : "transition-colors group-hover:text-blush"}>
                        {nav[page]}
                      </span>
                    </Link>
                  </m.li>
                ))}
              </m.ul>
            </nav>
            <m.div
              className="container-x flex flex-col gap-6 border-t border-ivory/15 py-8 sm:flex-row sm:items-center sm:justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
            >
              <div className="space-y-1 text-sm">
                <a href={`tel:${site.phoneE164}`} className="block text-lg">
                  {site.phoneDisplay}
                </a>
                <a href={`mailto:${site.email}`} className="block text-ivory/75">
                  {site.email}
                </a>
                <p className="text-ivory/60">{available}</p>
              </div>
              <div className="flex items-center justify-between gap-6">
                <SocialLinks tone="dark" />
                <LanguageSwitch locale={locale} pathname={pathname} label={nav.language} className="flex sm:hidden" />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LanguageSwitch({
  locale,
  pathname,
  label,
  className = "",
}: {
  locale: Locale;
  pathname: string;
  label: string;
  className?: string;
}) {
  const page = pageKeyFromPath(pathname);
  return (
    <nav aria-label={label} className={`items-center text-xs font-semibold tracking-[0.16em] ${className}`}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="px-1.5 opacity-40" aria-hidden="true">/</span>}
          <Link
            href={href(l, page)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            className={`inline-flex h-11 min-w-8 items-center justify-center uppercase transition-opacity ${
              l === locale ? "opacity-100" : "opacity-55 hover:opacity-100"
            }`}
          >
            {l}
          </Link>
        </span>
      ))}
    </nav>
  );
}
