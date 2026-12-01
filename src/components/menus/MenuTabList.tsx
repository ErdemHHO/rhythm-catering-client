"use client";

import { useRef, type KeyboardEvent } from "react";
import { panelId, tabId } from "./ids";

type Tab = { id: string; name: string };

type Props = {
  tabs: Tab[];
  activeId: string;
  label: string;
  onSelect: (id: string) => void;
};

/** WAI-ARIA tab list with roving focus (Arrow keys, Home, End). */
export function MenuTabList({ tabs, activeId, label, onSelect }: Props) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const keyTargets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = keyTargets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onSelect(tabs[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex flex-wrap gap-2 sm:gap-3"
    >
      {tabs.map((tab, i) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            id={tabId(tab.id)}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls={panelId(tab.id)}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`min-h-11 scroll-mt-28 cursor-pointer rounded-full border px-5 font-serif text-lg transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordo focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:min-h-12 sm:px-6 sm:text-xl lg:text-2xl ${
              active ? "border-bordo bg-bordo text-ivory" : "border-line bg-ivory text-ink hover:border-bordo/50 hover:text-bordo"
            }`}
          >
            {tab.name}
          </button>
        );
      })}
    </div>
  );
}
