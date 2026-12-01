import hero from "@/assets/photos/hero.jpg";
import buffet from "@/assets/photos/buffet.jpg";
import fair from "@/assets/photos/fair.jpg";
import conference from "@/assets/photos/conference.jpg";
import concert from "@/assets/photos/concert.jpg";
import plated from "@/assets/photos/plated.jpg";
import coffee from "@/assets/photos/coffee.jpg";
import pour from "@/assets/photos/pour.jpg";
import cocktails from "@/assets/photos/cocktails.jpg";
import bowl from "@/assets/photos/bowl.jpg";
import tableFlowers from "@/assets/photos/tableFlowers.jpg";
import chef from "@/assets/photos/chef.jpg";
import banquet from "@/assets/photos/banquet.jpg";
import tent from "@/assets/photos/tent.jpg";
import tableSetting from "@/assets/photos/tableSetting.jpg";
import grill from "@/assets/photos/grill.jpg";
import rooftop from "@/assets/photos/rooftop.jpg";
import interior from "@/assets/photos/interior.jpg";
import terrace from "@/assets/photos/terrace.jpg";

/**
 * Business facts taken from the client's content form.
 * Values marked TODO are placeholders until the client confirms them.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rhythmcatering.com.tr").replace(/\/$/, "");

export const site = {
  name: "Rhythm Catering",
  legalName: "Rhythm Group",
  phoneDisplay: "0541 288 46 21",
  phoneE164: "+905412884621",
  email: "info@rhythmgroup.com.tr",
  whatsapp: "https://wa.me/905412884621",
  social: {
    instagram: "https://www.instagram.com/rhythmcatering",
    // TODO: confirm the Facebook page address with the client.
    facebook: "https://www.facebook.com/rhythmcatering",
  },
  references: [
    "Kaap Mutfak",
    "FKK Güney Oto",
    "3E",
    "Empotek",
    "Rutec",
    "Plastay Kimya",
    "Erinöz Mobilya",
    "Kimteks Kimya",
  ],
} as const;

/**
 * Sample photography (Unsplash, bundled locally) until the client's own photos
 * arrive. Static imports give next/image intrinsic sizes and blur placeholders.
 */
export const photos = {
  hero,
  buffet,
  fair,
  conference,
  concert,
  plated,
  coffee,
  pour,
  cocktails,
  bowl,
  tableFlowers,
  chef,
  banquet,
  tent,
  tableSetting,
  grill,
  rooftop,
  interior,
  terrace,
} as const;

export type PhotoKey = keyof typeof photos;
