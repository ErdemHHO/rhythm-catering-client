import { Reveal } from "../motion/Reveal";
import { Plus } from "../ui/icons";

type Item = { q: string; a: string };

/** Frequently asked questions as native, keyboard-accessible disclosures. */
export function Faq({ items }: { items: Item[] }) {
  return (
    <Reveal className="mt-12 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordo [&::-webkit-details-marker]:hidden">
            <h3 className="display text-xl text-ink md:text-2xl">{item.q}</h3>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-bordo transition-transform duration-300 group-open:rotate-45">
              <Plus size={18} aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone">{item.a}</p>
        </details>
      ))}
    </Reveal>
  );
}
