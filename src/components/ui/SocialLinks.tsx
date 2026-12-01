import { site } from "@/content/site";
import { Facebook, Instagram, WhatsApp } from "./icons";

const links = [
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsApp },
];

/** Consistent, labelled social icon buttons (44px touch targets). */
export function SocialLinks({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const styles =
    tone === "dark"
      ? "border-ivory/25 text-ivory hover:bg-ivory hover:text-bordo"
      : "border-bordo/25 text-bordo hover:bg-bordo hover:text-ivory";

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} ${label}`}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 ${styles}`}
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
