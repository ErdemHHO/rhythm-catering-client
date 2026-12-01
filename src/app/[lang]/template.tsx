"use client";

import { m } from "framer-motion";
import { useState, type ReactNode } from "react";

let isFirstPage = true;

/**
 * Page transition: client-side navigations fade the new page in with a gentle
 * rise. The very first (server-rendered) page is shown immediately so the
 * transition never delays Largest Contentful Paint.
 */
export default function Template({ children }: { children: ReactNode }) {
  const [animateIn] = useState(() => {
    if (typeof window === "undefined") return false;
    const shouldAnimate = !isFirstPage;
    isFirstPage = false;
    return shouldAnimate;
  });

  return (
    <m.div
      initial={animateIn ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
