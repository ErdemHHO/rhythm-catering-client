/** CSS-driven marquee (compositor-only transform, paused for reduced motion). */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 font-serif text-3xl italic md:px-10 md:text-5xl">{item}</span>
          <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 fill-current opacity-60" aria-hidden="true">
            <path d="M5 0 10 5 5 10 0 5Z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden border-y border-bordo/15 bg-ivory py-6 text-bordo md:py-8">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
