"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { site } from "@/content/site";
import { WhatsApp } from "../ui/icons";

/** Floating WhatsApp shortcut that appears once the visitor starts scrolling. */
export function WhatsAppFab({ label }: { label: string }) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 400));

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-2 rounded-full bg-bordo pr-5 pl-4 text-ivory shadow-[0_12px_30px_-10px_rgba(43,9,16,.6)] sm:right-6 sm:bottom-6"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <WhatsApp size={24} />
          <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] sm:inline">WhatsApp</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
