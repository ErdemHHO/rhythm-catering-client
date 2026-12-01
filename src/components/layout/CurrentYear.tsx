"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Rendered on the client only, so the prerendered footer never shows a stale year. */
export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return <>{year}</>;
}
