import type { ReactNode } from "react";
import { Reveal } from "../motion/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, children, id, tone = "light", align = "left", className = "" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow ${tone === "dark" ? "text-blush" : "text-bordo"} ${center ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`display mt-5 text-[2.5rem] sm:text-5xl lg:text-[3.6rem] ${tone === "dark" ? "text-ivory" : "text-ink"}`}
      >
        {title}
      </h2>
      {children && (
        <div className={`mt-6 text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-ivory/75" : "text-stone"}`}>
          {children}
        </div>
      )}
    </Reveal>
  );
}
