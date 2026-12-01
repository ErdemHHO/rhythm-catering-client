import { site } from "@/content/site";
import { Stagger, StaggerItem } from "../motion/Reveal";

/** Typographic reference wall (client logos can replace the names later). */
export function References() {
  return (
    <Stagger as="ul" className="grid grid-cols-2 border-t border-l border-line md:grid-cols-4" stagger={0.05}>
      {site.references.map((name) => (
        <StaggerItem
          as="li"
          key={name}
          className="group flex min-h-28 items-center justify-center border-r border-b border-line px-4 text-center transition-colors duration-500 hover:bg-bordo md:min-h-36"
        >
          <span className="font-serif text-xl tracking-[0.12em] text-ink/75 uppercase transition-colors duration-500 group-hover:text-ivory md:text-2xl">
            {name}
          </span>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
