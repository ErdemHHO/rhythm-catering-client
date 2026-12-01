"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { photos, type PhotoKey } from "@/content/photos";
import { ease } from "../motion/Reveal";
import { ChevronLeft, ChevronRight, Close, Plus } from "../ui/icons";

type Item = { photo: PhotoKey; alt: string };
type Labels = { open: string; close: string; previous: string; next: string };

/** Masonry gallery with an accessible, keyboard-navigable lightbox. */
export function GalleryGrid({ items, labels }: { items: Item[]; labels: Labels }) {
  const [active, setActive] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setActive((current) => {
      if (current !== null) triggers.current[current]?.focus();
      return null;
    });
  }, []);

  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (active === null) return;
    closeButton.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <m.li
            key={item.photo}
            className="mb-4 break-inside-avoid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
          >
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${labels.open}: ${item.alt}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl"
            >
              <div className={`relative w-full ${i % 3 === 1 ? "aspect-[3/4]" : i % 3 === 2 ? "aspect-square" : "aspect-[4/3]"}`}>
                <Image
                  src={photos[item.photo]}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
                />
              </div>
              <span className="absolute inset-0 flex items-end justify-between gap-4 bg-gradient-to-t from-wine/80 via-transparent p-5 text-left text-sm text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="line-clamp-2">{item.alt}</span>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-bordo">
                  <Plus size={18} />
                </span>
              </span>
            </button>
          </m.li>
        ))}
      </ul>

      <AnimatePresence>
        {active !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={items[active].alt}
            className="on-dark fixed inset-0 z-[70] flex items-center justify-center bg-wine/95 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            onClick={close}
          >
            <AnimatePresence mode="wait">
              <m.figure
                key={active}
                className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-[70vh] w-full">
                  <Image
                    src={photos[items[active].photo]}
                    alt={items[active].alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="mt-4 text-center text-sm text-ivory/80">
                  {items[active].alt} · {active + 1}/{items.length}
                </figcaption>
              </m.figure>
            </AnimatePresence>

            <button
              ref={closeButton}
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="absolute top-4 right-4 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory hover:text-bordo md:top-8 md:right-8"
            >
              <Close size={22} />
            </button>
            {[
              { dir: -1, label: labels.previous, Icon: ChevronLeft, pos: "left-2 md:left-8" },
              { dir: 1, label: labels.next, Icon: ChevronRight, pos: "right-2 md:right-8" },
            ].map(({ dir, label, Icon, pos }) => (
              <button
                key={dir}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(dir);
                }}
                aria-label={label}
                className={`absolute top-1/2 ${pos} inline-flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory hover:text-bordo`}
              >
                <Icon size={24} />
              </button>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
