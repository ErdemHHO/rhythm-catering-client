"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { photos, type PhotoKey } from "@/content/photos";
import { ease } from "../motion/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  photo: PhotoKey;
  breadcrumb: { home: string; homeHref: string };
};

/** Inner-page hero: dark wine field, subtle parallax photo and staged headline. */
export function PageHero({ eyebrow, title, lead, photo, breadcrumb }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="on-dark grain relative overflow-hidden bg-wine text-ivory">
      <m.div className="absolute inset-0 -z-10" style={{ y }}>
        <Image src={photos[photo]} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-wine/70 via-wine/60 to-wine" />
      </m.div>

      <div className="container-x pt-36 pb-20 md:pt-48 md:pb-28">
        <m.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-xs tracking-[0.14em] text-ivory/60 uppercase"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link href={breadcrumb.homeHref} className="hover:text-ivory">
                {breadcrumb.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ivory/90">
              {eyebrow}
            </li>
          </ol>
        </m.nav>
        <m.h1
          className="display max-w-4xl text-[2.9rem] sm:text-6xl lg:text-[5.2rem]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
        >
          {title}
        </m.h1>
        <m.p
          className="mt-8 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
        >
          {lead}
        </m.p>
      </div>
    </section>
  );
}
