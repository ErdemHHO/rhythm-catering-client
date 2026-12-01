import { site } from "@/content/site";
import { Reveal } from "../motion/Reveal";
import { ButtonLink } from "../ui/Button";

type Props = {
  title: string;
  text: string;
  primary: { label: string; href: string };
  whatsappLabel: string;
};

export function CtaBand({ title, text, primary, whatsappLabel }: Props) {
  return (
    <section aria-labelledby="cta-title" className="on-dark grain relative overflow-hidden bg-[linear-gradient(135deg,var(--color-bordo-deep)_0%,#4a0b16_55%,var(--color-wine-2)_100%)] text-ivory">
      <svg
        viewBox="0 0 40 40"
        className="pointer-events-none absolute -right-24 -bottom-24 h-[28rem] w-[28rem] text-blush/[0.07] md:h-[36rem] md:w-[36rem]"
        aria-hidden="true"
      >
        <g fill="currentColor">
          <path d="M11 2 18 9 11 16 4 9Z" />
          <path d="M29 2 36 9 29 16 22 9Z" />
          <path d="M11 24 18 31 11 38 4 31Z" />
          <path d="M29 24 36 31 29 38 22 31Z" />
          <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" />
        </g>
      </svg>
      <div className="container-x relative py-20 md:py-28">
        <Reveal className="max-w-4xl">
          <h2 id="cta-title" className="display text-[2.6rem] sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} variant="light">
              {primary.label}
            </ButtonLink>
            <ButtonLink href={site.whatsapp} variant="outline-light" external arrow={false}>
              {whatsappLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
