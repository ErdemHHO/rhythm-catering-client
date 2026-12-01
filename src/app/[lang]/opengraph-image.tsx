import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { hasLocale, locales } from "@/lib/i18n";

export const alt = "Rhythm Catering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : "tr");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #2b0910 0%, #5e0a17 55%, #800f20 100%)",
          color: "#fbf8f2",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <g fill="#f5f0e6">
              <path d="M11 2 18 9 11 16 4 9Z" />
              <path d="M29 2 36 9 29 16 22 9Z" opacity=".55" />
              <path d="M11 24 18 31 11 38 4 31Z" opacity=".55" />
              <path d="M29 24 36 31 29 38 22 31Z" />
              <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" />
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, letterSpacing: 10, fontWeight: 600 }}>RHYTHM</div>
            <div style={{ fontSize: 16, letterSpacing: 14, opacity: 0.8, fontFamily: "sans-serif" }}>CATERING</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 980 }}>{dict.home.title.join(" ")}</div>
          <div style={{ fontSize: 26, color: "#e3c4bb", fontFamily: "sans-serif", letterSpacing: 2 }}>
            {dict.home.eyebrow}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
