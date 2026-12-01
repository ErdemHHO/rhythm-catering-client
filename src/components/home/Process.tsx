"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Stagger, StaggerItem } from "../motion/Reveal";

type Step = { title: string; text: string };

/** Four-step operations timeline; the rule fills as the section scrolls by. */
export function Process({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative mt-16 md:mt-20">
      <div className="absolute top-[1.35rem] right-0 left-0 hidden h-px bg-ivory/15 lg:block" aria-hidden="true">
        <m.div className="h-full origin-left bg-blush" style={{ scaleX: progress }} />
      </div>
      <Stagger as="ol" className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10" stagger={0.12}>
        {steps.map((step, i) => (
          <StaggerItem as="li" key={step.title} className="relative">
            <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-blush/60 bg-wine font-serif text-lg text-blush">
              {i + 1}
            </span>
            <h3 className="display mt-6 text-3xl text-ivory">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory/70">{step.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
