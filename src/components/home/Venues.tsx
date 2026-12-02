import { Stagger, StaggerItem } from "../motion/Reveal";
import { MapPin } from "../ui/icons";

type Venue = { name: string; place: string; text: string };

/** Fair and event venues the team serves, as a card grid. */
export function Venues({ venues }: { venues: Venue[] }) {
  return (
    <Stagger as="ul" className="mt-14 grid gap-4 md:grid-cols-3">
      {venues.map((venue) => (
        <StaggerItem as="li" key={venue.name} className="rounded-[1.25rem] border border-line bg-cream p-8 md:p-10">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-bordo uppercase">
            <MapPin size={16} aria-hidden="true" />
            {venue.place}
          </p>
          <h3 className="display mt-5 text-2xl text-ink md:text-[1.75rem]">{venue.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-stone">{venue.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
