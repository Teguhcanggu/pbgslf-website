# pbgslf.com — Website Jiwa Karya Konsultan (JKK)

Source code website **Jiwa Karya Konsultan** — konsultan spesialis **SLF (Sertifikat Laik Fungsi) bangunan existing** dan **PBG** di Kabupaten Badung, Bali. Dipimpin arsitek berlisensi IAI.

> Repo ini berisi **kode website saja** (untuk kolaborasi pengembangan & desain). Konten/data bisnis internal tidak ada di repo ini.

## Stack

| Bagian | Teknologi |
|---|---|
| Framework | [Astro](https://astro.build) 4 — static output, zero-JS by default |
| Styling | Tailwind CSS 3 (`tailwind.config.cjs` berisi design tokens) |
| Font | Fraunces (heading, serif) + Inter (body) — self-host via `@fontsource` |
| Hosting | Cloudflare Pages (build `npm run build`, output `dist/`) |
| i18n | `/id/` (default, aktif) · `/en/` (fase berikutnya) |

## Menjalankan lokal

```bash
npm install
npm run dev        # dev server → http://localhost:4321
npm run build      # build statis → dist/
npm run preview    # serve hasil build
```

## Struktur

```
├─ astro.config.mjs            # site URL, i18n (id default), sitemap
├─ tailwind.config.cjs         # DESIGN TOKENS (warna, font) — lihat di bawah
├─ src/
│  ├─ layouts/Base.astro       # <head>: meta, OG, canonical, hreflang, JSON-LD, tracking stub
│  ├─ components/              # Header, Footer, Hero, UrgencyBanner, ServiceCard,
│  │                           # ProcessTimeline, FaqAccordion, EstimatorCalculator,
│  │                           # StickyWhatsApp, CtaSection, TrustBadgeRow
│  ├─ data/                    # faq.ts (12 Q&A), services.ts, areas.ts
│  └─ pages/
│     ├─ index.astro           # redirect → /id/
│     ├─ 404.astro
│     └─ id/
│        ├─ index.astro                    # Beranda
│        ├─ layanan/slf-bangunan-existing.astro   # halaman pilar
│        ├─ layanan/perpanjangan-slf.astro
│        ├─ layanan/pengkajian-teknis-audit-bangunan.astro
│        ├─ layanan/pbg.astro
│        ├─ fast-track-penertiban.astro    # landing urgensi
│        ├─ harga.astro                    # kalkulator estimasi per m²
│        ├─ studi-kasus.astro
│        ├─ tentang.astro
│        └─ kontak.astro                   # form → WhatsApp (client-side, tanpa backend)
└─ public/
   ├─ assets/img/              # logo, favicon, foto (sudah disanitasi)
   ├─ assets/js/tracking.js    # stub analytics (ID kosong — diisi saat GA4/Pixel ada)
   ├─ _headers                 # security headers (CSP dll) + cache Cloudflare
   ├─ _redirects               # 301 URL situs lama → struktur baru
   └─ robots.txt
```

## Design tokens (lihat `tailwind.config.cjs`)

| Token | Nilai | Pakai |
|---|---|---|
| `navy` | `#0E1B2A` | Section gelap, hero, footer (kepercayaan legal) |
| `charcoal` | `#1F2933` | Teks gelap / alternatif dark |
| `clay` | `#C2703D` | Aksen arsitektural — CTA, garis aksen |
| `sand` | `#F5F1EA` | Latar terang hangat |
| `ink` | `#2A3441` | Body text di latar terang |
| `urgent` | `#B43A2E` | HANYA untuk banner urgensi/darurat (hemat) |
| `success` | `#2E7D5B` | Konfirmasi/positif |

Arah desain: **trust-first untuk jasa legal/profesional** — typography-as-architecture (Fraunces besar), whitespace lega, selang-seling section gelap/terang, micro-interaction fungsional, mobile-first. Hindari neo-brutalism/anti-design.

## Aturan konten (wajib dipertahankan saat redesain)

1. **Kontak hanya WhatsApp `0813-5387-3296`** (`wa.me/6281353873296`) — tanpa email di website.
2. **Satu `<h1>` per halaman**; title/meta description sudah dioptimasi SEO — jangan diganti tanpa alasan.
3. **JSON-LD** (`ProfessionalService`, `Service`, `FAQPage`, `BreadcrumbList`) jangan dihapus.
4. Angka fakta di banner/copy (penindakan Satpol PP, deadline OTA) **bersumber** — jangan diubah/dilebih-lebihkan.
5. Tarif di halaman Harga = tarif resmi; selalu dengan disclaimer "tergantung kompleksitas & kelengkapan dokumen".
6. Jangan tambah klaim baru (testimoni, angka klien, rating) tanpa bukti.
7. NAP: Jl. Pantai Batu Bolong No. 1B, Canggu, Kuta Utara, Badung, Bali 80361.

## Deploy (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy dist --project-name jkk-website --branch <branch>
```

- Branch `redesign`/`staging` = preview (otomatis `X-Robots-Tag: noindex`).
- Branch `main` = production (saat domain `pbgslf.com` di-attach).

## Lisensi

© 2026 CV Jiwa Karya Konsultan. Source dibagikan untuk keperluan kolaborasi pengembangan/desain website JKK — bukan lisensi open-source; hubungi pemilik untuk penggunaan lain.
