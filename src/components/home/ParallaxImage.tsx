"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  strength?: number;
};

/** Image that drifts slightly against the scroll direction inside a clipped frame. */
export function ParallaxImage({ src, alt, sizes, className = "", strength = 10 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <m.div className="absolute -inset-y-[12%] inset-x-0" style={{ y }}>
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
      </m.div>
    </div>
  );
}
