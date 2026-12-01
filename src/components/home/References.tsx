import Image from "next/image";
import { references } from "@/content/references";
import { Stagger, StaggerItem } from "../motion/Reveal";

/** Client logo wall (from the Rhythm Group brochure). */
export function References() {
  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" stagger={0.04}>
      {references.map(({ name, logo }) => (
        <StaggerItem
          as="li"
          key={name}
          className="group relative flex aspect-[3/2] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white p-4 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-bordo/40 hover:shadow-[0_20px_40px_-24px_rgba(43,9,16,.45)]"
        >
          {logo ? (
            <Image
              src={logo}
              alt={name}
              sizes="(min-width: 1024px) 14vw, (min-width: 640px) 30vw, 45vw"
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="font-serif text-xl tracking-[0.12em] text-ink/80 uppercase">{name}</span>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
