"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readHash = () => window.location.hash.slice(1);
const serverHash = () => "";

/**
 * Keeps the selected menu in sync with the URL hash, so links such as
 * `/tr/menuler#lunch-box` open the right menu and the choice is shareable.
 */
export function useMenuSelection(ids: string[]) {
  const hash = useSyncExternalStore(subscribe, readHash, serverHash);
  const [selected, setSelected] = useState<string | null>(null);

  const activeId = selected ?? (ids.includes(hash) ? hash : ids[0]);

  const select = useCallback((id: string) => {
    setSelected(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  return { activeId, select };
}
