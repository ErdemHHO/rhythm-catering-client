import type { ComponentType, ReactNode } from "react";
import { getDictionary } from "@/content";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { Stagger, StaggerItem } from "../motion/Reveal";
import { Clock, Mail, MapPin, Phone, WhatsApp } from "../ui/icons";

type Channel = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  Icon: ComponentType<{ size?: number }>;
};

function channelsFor(locale: Locale): Channel[] {
  const { contact, common } = getDictionary(locale);
  return [
    { label: contact.phone, value: site.phoneDisplay, href: `tel:${site.phoneE164}`, Icon: Phone },
    { label: `${contact.phone} 2`, value: site.phone2Display, href: `tel:${site.phone2E164}`, Icon: Phone },
    { label: contact.email, value: site.email, href: `mailto:${site.email}`, Icon: Mail },
    { label: "WhatsApp", value: common.whatsapp, href: site.whatsapp, Icon: WhatsApp, external: true },
    { label: contact.hours, value: contact.hoursValue, Icon: Clock },
    {
      label: contact.address,
      value: `${site.address.district} / ${site.address.city}`,
      href: site.address.mapsUrl,
      Icon: MapPin,
      external: true,
    },
  ];
}

const card = "group flex items-center gap-5 rounded-[1.25rem] border border-line bg-ivory p-5 transition-[border-color,transform] duration-300";

function ChannelCard({ channel, children }: { channel: Channel; children: ReactNode }) {
  if (!channel.href) return <div className={card}>{children}</div>;
  return (
    <a
      href={channel.href}
      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${card} hover:-translate-y-0.5 hover:border-bordo`}
    >
      {children}
    </a>
  );
}

/** Contact page list of direct channels (phone, email, WhatsApp, hours, address). */
export function ContactChannels({ locale }: { locale: Locale }) {
  return (
    <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
      {channelsFor(locale).map((channel) => (
        <StaggerItem as="li" key={channel.label}>
          <ChannelCard channel={channel}>
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bordo/10 text-bordo transition-colors duration-300 group-hover:bg-bordo group-hover:text-ivory">
              <channel.Icon size={20} />
            </span>
            <span>
              <span className="block text-xs font-semibold tracking-[0.16em] text-stone uppercase">{channel.label}</span>
              <span className="mt-1 block font-serif text-xl break-all text-ink sm:text-2xl">{channel.value}</span>
            </span>
          </ChannelCard>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
