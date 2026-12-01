import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rhythm Catering",
    short_name: "Rhythm",
    description: "Fuar, kongre, konser ve kurumsal etkinlikler için profesyonel catering.",
    start_url: "/tr",
    display: "standalone",
    background_color: "#f5f0e6",
    theme_color: "#800f20",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
