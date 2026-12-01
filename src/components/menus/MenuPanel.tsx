"use client";

import { m } from "framer-motion";
import Image from "next/image";
import type { Menu } from "@/content/menus";
import { photos } from "@/content/photos";
import { ease } from "../motion/Reveal";
import { panelId, tabId } from "./ids";
import { MenuSectionList } from "./MenuSectionList";

/**
 * One tab panel. It is always rendered (inactive panels are `hidden`) so every
 * menu stays in the HTML for search engines; activation replays the entrance.
 */
export function MenuPanel({ menu, active }: { menu: Menu; active: boolean }) {
  return (
    <div
      id={panelId(menu.id)}
      role="tabpanel"
      aria-labelledby={tabId(menu.id)}
      hidden={!active}
      tabIndex={0}
      className="mt-8 rounded-[1.25rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordo focus-visible:ring-offset-4 focus-visible:ring-offset-cream sm:mt-12"
    >
      <m.div
        key={active ? "active" : "idle"}
        className="grid gap-10 lg:grid-cols-12 lg:gap-16"
        initial={active ? { opacity: 0, y: 24 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] sm:aspect-[2/1] lg:aspect-[3/4]">
              <Image
                src={photos[menu.photo]}
                alt={menu.photoAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine/90 to-transparent p-5 pt-16 text-ivory sm:p-6 sm:pt-20">
                <p className="eyebrow text-blush">Rhythm Catering</p>
                <p className="display mt-2 text-3xl sm:text-4xl">{menu.name}</p>
              </div>
            </div>
            <p className="mt-5 leading-relaxed text-stone sm:mt-6">{menu.tagline}</p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <MenuSectionList sections={menu.sections} />
          {menu.footnote && (
            <p className="mt-12 rounded-2xl border border-line bg-ivory p-6 text-sm leading-relaxed text-stone">
              {menu.footnote}
            </p>
          )}
        </div>
      </m.div>
    </div>
  );
}
