"use client";

import { m } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

type Variant = "primary" | "light" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-bordo text-ivory hover:bg-bordo-deep",
  light: "bg-ivory text-bordo hover:bg-cream",
  outline: "border border-bordo/35 text-bordo hover:border-bordo hover:bg-bordo hover:text-ivory",
  "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-bordo",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

/** Link styled as a button, with a springy hover lift and sliding arrow. */
export function ButtonLink({ href, children, variant = "primary", className = "", external, arrow = true }: Props) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <m.span variants={{ rest: { x: 0 }, hover: { x: 4 } }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>
          <ArrowRight size={18} />
        </m.span>
      )}
    </>
  );

  return (
    <m.span
      className="inline-flex"
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      animate="rest"
      variants={{ rest: { y: 0 }, hover: { y: -2 } }}
    >
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}>
          {content}
        </a>
      ) : (
        <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
          {content}
        </Link>
      )}
    </m.span>
  );
}

export const buttonClasses = (variant: Variant = "primary") => `${base} ${variants[variant]}`;
