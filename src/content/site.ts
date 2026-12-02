/**
 * Business facts from the client's content form and the Rhythm Group brochure.
 * Values marked TODO are placeholders until the client confirms them.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhythmcatering.com.tr").replace(/\/$/, "");

const addressQuery = "Cumhuriyet Mahallesi Yeniyol Sokak No: 39, Sarıyer, İstanbul";

export const site = {
  name: "Rhythm Catering",
  legalName: "Rhythm Group",
  phoneDisplay: "0541 288 46 21",
  phoneE164: "+905412884621",
  // Second number listed in the Rhythm Group brochure.
  phone2Display: "0538 024 73 21",
  phone2E164: "+905380247321",
  email: "info@rhythmgroup.com.tr",
  whatsapp: "https://wa.me/905412884621",
  groupWebsite: "https://www.rhythmgroup.com.tr",
  address: {
    street: "Cumhuriyet Mahallesi Yeniyol Sokak No: 39",
    district: "Sarıyer",
    city: "İstanbul",
    country: "TR",
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`,
    embedUrl: `https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${encodeURIComponent(addressQuery).replace(/%20/g, "+")}`,
  },
  social: {
    instagram: "https://www.instagram.com/rhythmcatering",
    instagramGroup: "https://www.instagram.com/rhythmmgroup",
    // TODO: confirm the Facebook page address with the client.
    facebook: "https://www.facebook.com/rhythmcatering",
  },
} as const;
