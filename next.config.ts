import type { NextConfig } from "next";

import { defaultLocale, defaultLocaleSlugs, pageKeys } from "./src/lib/i18n";

/**
 * Routing:
 * - File-system routes live under `/[lang]/<page>` with English segments.
 * - Turkish (default locale) is public without a prefix and with Turkish
 *   slugs: `/`, `/hakkimizda`, `/menuler` … rewritten to `/tr/...` internally.
 * - English keeps its prefix: `/en`, `/en/about` …
 * - Any old `/tr/...` URL permanently redirects to its prefix-free version.
 */
const internalPages = pageKeys.filter((page) => page !== "home");

const prefixFreeRewrites = [
  { source: "/", destination: `/${defaultLocale}` },
  ...internalPages.map((page) => ({
    source: `/${defaultLocaleSlugs[page]}`,
    destination: `/${defaultLocale}/${page}`,
  })),
];

const legacyPrefixRedirects = [
  { source: `/${defaultLocale}`, destination: "/", permanent: true },
  ...internalPages.flatMap((page) => {
    const publicPath = `/${defaultLocaleSlugs[page]}`;
    const sources = new Set([`/${defaultLocale}/${defaultLocaleSlugs[page]}`, `/${defaultLocale}/${page}`]);
    return [...sources].map((source) => ({ source, destination: publicPath, permanent: true }));
  }),
];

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
    return legacyPrefixRedirects;
  },
  async rewrites() {
    return prefixFreeRewrites;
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
