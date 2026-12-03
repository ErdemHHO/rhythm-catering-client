"use client";

import { m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { photos, type PhotoKey } from "@/content/photos";
import { ease } from "../motion/Reveal";
import { ArrowUpRight } from "../ui/icons";

type Props = {
  index: number;
  title: string;
  description: string;
  photo: PhotoKey;
  /** Descriptive alt text; defaults to the service title. */
  alt?: string;
  href: string;
  large?: boolean;
  className?: string;
};

export function ServiceCard({ index, title, description, photo, alt, href, large, className = "" }: Props) {
  return (
    <m.article
      className={`on-dark group relative isolate overflow-hidden rounded-[1.25rem] bg-wine text-ivory focus-within:ring-2 focus-within:ring-bordo focus-within:ring-offset-4 focus-within:ring-offset-cream ${className}`}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <m.div
        className="absolute inset-0 -z-10"
        variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
        transition={{ duration: 0.9, ease }}
      >
        <Image
          src={photos[photo]}
          alt={alt ?? title}
          fill
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover"
        />
      </m.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wine via-wine/55 to-wine/5" />
      <m.div
        className="absolute inset-0 -z-10 bg-bordo/70 mix-blend-multiply"
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.5 }}
      />

      <Link
        href={href}
        className={`flex h-full flex-col justify-between p-6 md:p-8 ${large ? "min-h-[26rem] md:min-h-[34rem]" : "min-h-[22rem]"}`}
      >
        <div className="flex items-start justify-between">
          <span className="font-sans text-xs font-semibold tracking-[0.2em] text-blush">
            {String(index).padStart(2, "0")}
          </span>
          <m.span
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35"
            variants={{ rest: { rotate: 0, backgroundColor: "rgba(251,248,242,0)" }, hover: { rotate: 45, backgroundColor: "rgba(251,248,242,1)" } }}
            transition={{ duration: 0.4, ease }}
          >
            <ArrowUpRight size={18} className="transition-colors duration-300 group-hover:text-bordo" />
          </m.span>
        </div>
        <div>
          <h3 className={`display ${large ? "text-4xl md:text-5xl" : "text-3xl"}`}>{title}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">{description}</p>
        </div>
      </Link>
    </m.article>
  );
}
