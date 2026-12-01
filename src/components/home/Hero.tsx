"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { ease } from "../motion/Reveal";
import { ButtonLink } from "../ui/Button";

type Props = {
  eyebrow: string;
  title: string[];
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  scrollLabel: string;
  available: string;
};

/** Full-bleed hero with a slow settle-in zoom and scroll parallax. */
export function Hero({ eyebrow, title, lead, primary, secondary, scrollLabel, available }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="on-dark grain relative flex min-h-[100svh] flex-col overflow-hidden bg-wine text-ivory"
    >
      <m.div className="absolute inset-0 -z-10" style={{ y: imageY }}>
        <m.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image
            src={photos.hero}
            alt=""
            fill
            priority
            fetchPriority="high"
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
          />
        </m.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,9,16,.55)_0%,rgba(43,9,16,.35)_35%,rgba(43,9,16,.92)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,9,16,.7)_0%,rgba(43,9,16,.25)_55%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(128,15,32,.55),transparent_60%)]" />
      </m.div>

      <m.div style={{ y: contentY, opacity: fade }} className="container-x flex flex-1 flex-col justify-end pt-32 pb-14 md:pb-20">
        <m.p
          className="eyebrow text-blush"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        >
          {eyebrow}
        </m.p>

        <h1 id="hero-title" className="display mt-6 text-[3.1rem] leading-[0.95] sm:text-7xl lg:text-[7.4rem]">
          {title.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <m.span
                className={`block ${i === title.length - 1 ? "italic text-blush" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease, delay: 0.3 + i * 0.12 }}
              >
                {line}
              </m.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <m.p
            className="max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.75 }}
          >
            {lead}
          </m.p>
          <m.div
            className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.9 }}
          >
            <ButtonLink href={primary.href} variant="light">
              {primary.label}
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="outline-light" arrow={false}>
              {secondary.label}
            </ButtonLink>
          </m.div>
        </div>
      </m.div>

      <m.div
        className="container-x flex items-center justify-between border-t border-ivory/15 py-5 text-xs tracking-[0.16em] text-ivory/70 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="flex items-center gap-3">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blush" />
          </span>
          {available} ·{" "}
          <a href={`tel:${site.phoneE164}`} className="hover:text-ivory">
            {site.phoneDisplay}
          </a>
        </span>
        <a href="#intro" className="hidden items-center gap-3 hover:text-ivory sm:flex">
          {scrollLabel}
          <span className="relative block h-8 w-px overflow-hidden bg-ivory/25">
            <m.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ivory"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </a>
      </m.div>
    </section>
  );
}
