/**
 * Placeholder wordmark: a four-diamond "rhythm" mark with a classic serif,
 * uppercase logotype — following the brand form's description of the logo.
 * Replace with the client's official artwork when it is delivered.
 */
export function Logo({ className = "", showTagline = true }: { className?: string; showTagline?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0 md:h-9 md:w-9" aria-hidden="true" focusable="false">
        <g fill="currentColor">
          <path d="M11 2 18 9 11 16 4 9Z" />
          <path d="M29 2 36 9 29 16 22 9Z" opacity=".55" />
          <path d="M11 24 18 31 11 38 4 31Z" opacity=".55" />
          <path d="M29 24 36 31 29 38 22 31Z" />
          <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-semibold tracking-[0.18em] md:text-[1.6rem]">RHYTHM</span>
        {showTagline && (
          <span className="mt-1 font-sans text-[0.58rem] font-semibold tracking-[0.55em] opacity-80">CATERING</span>
        )}
      </span>
    </span>
  );
}
