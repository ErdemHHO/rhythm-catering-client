import { readFile } from "node:fs/promises";
import { join } from "node:path";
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
  const logo = await readFile(join(process.cwd(), "public/brand/logo-ivory.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
        <img src={logoSrc} width={257} height={120} alt="" />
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
