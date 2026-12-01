"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { ArrowUp } from "../ui/icons";

const SHOW_AFTER_PX = 600;

/** Floating button that appears after scrolling and returns to the top of the page. */
export function BackToTop({ label }: { label: string }) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > SHOW_AFTER_PX));

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // Keep keyboard users oriented: the button disappears, so move focus to the content start.
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={scrollToTop}
          aria-label={label}
          title={label}
          className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-bordo text-ivory shadow-[0_12px_30px_-10px_rgba(43,9,16,.6)] transition-colors hover:bg-bordo-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordo focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <ArrowUp size={22} />
        </m.button>
      )}
    </AnimatePresence>
  );
}
