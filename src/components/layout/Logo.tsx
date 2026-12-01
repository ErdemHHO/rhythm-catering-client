/**
 * Official Rhythm Catering logo (framed serif wordmark).
 * Rendered as a CSS mask so it inherits `currentColor` and works on both
 * light and dark backgrounds from a single asset.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Rhythm Catering"
      className={`inline-block aspect-[857/401] bg-current ${className}`}
      style={{
        maskImage: "url(/brand/logo-mask.png)",
        WebkitMaskImage: "url(/brand/logo-mask.png)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}
