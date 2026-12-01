import type { NextConfig } from "next";

/**
 * Turkish pages are served on Turkish slugs (e.g. /tr/hakkimizda) while the
 * file-system routes use neutral English segments. Rewrites map the public
 * Turkish URL to the internal route; redirects keep a single canonical URL.
 */
const trSlugs: Record<string, string> = {
  about: "hakkimizda",
  services: "hizmetler",
  gallery: "galeri",
  quote: "teklif-al",
  contact: "iletisim",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/", destination: "/tr", permanent: false },
      ...Object.entries(trSlugs).map(([internal, slug]) => ({
        source: `/tr/${internal}`,
        destination: `/tr/${slug}`,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return Object.entries(trSlugs).map(([internal, slug]) => ({
      source: `/tr/${slug}`,
      destination: `/tr/${internal}`,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
