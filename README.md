# Rhythm Catering — Kurumsal Web Sitesi

Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · framer-motion · TypeScript.

## Komutlar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run start
npm run lint
```

## Yapı

| Yol | İçerik |
| --- | --- |
| `src/app/[lang]/` | TR/EN sayfalar: ana sayfa, hakkımızda, hizmetler, galeri, teklif al, iletişim |
| `src/app/api/inquiry/route.ts` | İletişim ve teklif formu uç noktası (zod doğrulama, honeypot) |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `[lang]/opengraph-image.tsx` | Teknik SEO |
| `src/content/tr.ts`, `en.ts` | Tüm metinler (müşteri formundan) |
| `src/content/site.ts` | İletişim bilgileri, sosyal hesaplar, referanslar, fotoğraflar |
| `src/lib/seo.ts`, `schema.ts` | Metadata, canonical/hreflang ve Schema.org JSON-LD |
| `src/components/` | Layout, hareket (framer-motion), form ve UI bileşenleri |

Türkçe sayfalar Türkçe URL'lerle yayınlanır (`/tr/hakkimizda`, `/tr/teklif-al` …); eşleme `next.config.ts` içindeki rewrite/redirect kurallarıyla yapılır.

## Ortam değişkenleri

`.env.example` dosyasını `.env.local` olarak kopyalayın:

- `NEXT_PUBLIC_SITE_URL` — canonical, sitemap ve OG adresleri için gerçek alan adı.
- `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` — form e-postaları (Resend). Tanımlı değilse gönderimler yalnızca sunucu loguna yazılır.

## Yayın öncesi yapılacaklar

- [ ] Gerçek logo (`src/components/layout/Logo.tsx`, `public/logo.svg`, `src/app/icon.svg`)
- [ ] Gerçek fotoğraflar (`src/assets/photos/` — aynı dosya adlarıyla değiştirilebilir; şu an örnek Unsplash görselleri)
- [ ] Alan adı (`NEXT_PUBLIC_SITE_URL`) ve Facebook sayfa adresi (`src/content/site.ts`)
- [ ] Adres bilgisi gelirse Schema.org'a `address` eklenmesi (`src/lib/schema.ts`)
- [ ] KVKK aydınlatma metni bağlantısı
