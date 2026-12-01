"use client";

import { m } from "framer-motion";
import type { MenuSection } from "@/content/menus";
import { ease } from "../motion/Reveal";

/**
 * Two-column list of menu sections and their dishes. A menu with a single
 * section spans both columns and flows its dishes across them instead.
 */
export function MenuSectionList({ sections }: { sections: MenuSection[] }) {
  const single = sections.length === 1;
  return (
    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 md:gap-y-12">
      {sections.map((section, i) => (
        <m.section
          key={section.title}
          className={single ? "md:col-span-2" : undefined}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.08 * i }}
        >
          <h2 className="border-b border-bordo/20 pb-3 text-xs font-semibold tracking-[0.22em] text-bordo uppercase">
            {section.title}
          </h2>
          <ul className={single ? "mt-4 gap-x-12 md:columns-2 [&>li]:mb-4 [&>li]:break-inside-avoid" : "mt-4 space-y-4"}>
            {section.items.map((item) => (
              <li key={item.name + (item.note ?? "")}>
                <p className="font-serif text-[1.25rem] leading-snug text-ink first-letter:uppercase sm:text-[1.35rem]">{item.name}</p>
                {item.note && <p className="mt-0.5 text-sm leading-relaxed text-stone">{item.note}</p>}
              </li>
            ))}
          </ul>
        </m.section>
      ))}
    </div>
  );
}
