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

Türkçe varsayılan dildir ve öneksiz, Türkçe URL'lerle yayınlanır (`/`, `/hakkimizda`, `/menuler`, `/teklif-al` …); İngilizce `/en` önekini kullanır (`/en/about` …). Dosya sistemindeki rotalar `/[lang]/<sayfa>` yapısındadır; eşleme `next.config.ts` içindeki rewrite kurallarıyla yapılır ve eski `/tr/...` adresleri kalıcı (308) olarak öneksiz sürüme yönlendirilir.

## Ortam değişkenleri

`.env.example` dosyasını `.env.local` olarak kopyalayın:

- `NEXT_PUBLIC_SITE_URL` — canonical, sitemap ve OG adresleri için gerçek alan adı.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` — form e-postaları firmanın kendi posta kutusundan (SMTP) gönderilir. Alıcı `INQUIRY_TO_EMAIL` (varsayılan info@rhythmgroup.com.tr), gönderen `INQUIRY_FROM_EMAIL` (varsayılan `SMTP_USER`). SMTP tanımlı değilse gönderimler yalnızca sunucu loguna yazılır.

## İçerik kaynakları

- Web sitesi içerik formu (metinler, hizmetler, referanslar)
- Rhythm Group tanıtım dosyası (fotoğraflar, adres, referans logoları, grup hizmetleri)
- Rhythm Catering fuar menüsü (Signature, Select, Starter, Lunch Box, Refreshment Bar → `src/content/menus.ts`)

## Yayın öncesi yapılacaklar

- [ ] Gerçek alan adı bağlanınca Vercel'de `NEXT_PUBLIC_SITE_URL` ayarlanmalı (ayarlanmazsa canonical/sitemap Vercel üretim alan adını kullanır); ardından Google Search Console'da alan adı doğrulanıp `/sitemap.xml` gönderilmeli ve Google İşletme Profili açılmalı
- [ ] Facebook sayfa adresi (`src/content/site.ts` — dokümanlarda yer almıyor)
- [ ] Telefon numaralarının teyidi (form: 0541 288 46 21, broşür: 0538 024 73 21; ikisi de yayında)
- [x] Tüm görseller firmanın kendi etkinlik fotoğraflarından seçildi (`src/assets/photos/`, en uzun kenar 2400 px); yeni çekimler aynı anahtar adlarıyla değiştirilebilir
- [ ] KVKK aydınlatma metni bağlantısı
- [ ] Logo için vektör (SVG) dosya gelirse `public/brand/logo-mask.png` yerine kullanılması
