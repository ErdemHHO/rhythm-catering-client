import type { ComponentType } from "react";
import { Stagger, StaggerItem } from "../motion/Reveal";
import { Home, Layers, Palette, Sparkles } from "../ui/icons";

type Pillar = { title: string; text: string };

/** One icon per pillar, in the same order as the dictionary entries. */
const icons: ComponentType<{ size?: number }>[] = [Palette, Home, Sparkles, Layers];

/** Home page value pillars shown as an icon card grid. */
export function Pillars({ pillars }: { pillars: Pillar[] }) {
  return (
    <Stagger
      as="ul"
      className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
    >
      {pillars.map((pillar, i) => {
        const Icon = icons[i] ?? Sparkles;
        return (
          <StaggerItem as="li" key={pillar.title} className="group bg-ivory p-8 transition-colors duration-500 hover:bg-cream md:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-bordo/10 text-bordo transition-colors duration-500 group-hover:bg-bordo group-hover:text-ivory">
              <Icon size={26} />
            </span>
            <h3 className="display mt-6 text-2xl text-ink md:text-[1.75rem]">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone">{pillar.text}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
