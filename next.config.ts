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

/**
 * Canonical origin: an explicit NEXT_PUBLIC_SITE_URL wins; on Vercel the
 * project's production domain is used so canonicals, hreflang and the sitemap
 * always point at the host that actually serves the site.
 */
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelProductionUrl ? `https://${vercelProductionUrl}` : "");

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_SITE_URL: resolvedSiteUrl },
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
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          // Restrictive directives that do not affect Next.js inline scripts or styles.
          {
            key: "Content-Security-Policy",
            value: "base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'; upgrade-insecure-requests",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
