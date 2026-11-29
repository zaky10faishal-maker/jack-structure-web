# Jack Structure — Website Company Profile

Website konsultan struktur bangunan **Jack Structure**, dibangun dengan [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), dan di-deploy ke **Cloudflare Pages**.

## Mengubah konten

Hampir semua teks, angka, harga, portofolio, tim, testimoni, FAQ, dan kontak ada di satu file:

```
src/data/site.ts
```

Data di sana masih **dummy**, jadi ganti dengan data asli.

| Yang diganti | Lokasi |
|---|---|
| Logo | `public/brand/logo.png` (untuk background terang), `public/brand/logo-light.png` (untuk background gelap), `public/favicon.png`, `public/apple-touch-icon.png` |
| Gambar preview saat link dibagikan (WhatsApp/sosmed) | `public/og-image.jpg` (1200×630) |
| Domain | `astro.config.mjs` (`site`) dan `public/robots.txt` |
| Foto portofolio / tim | taruh di `public/`, lalu ganti placeholder di `src/pages/index.astro` |

## Menjalankan di komputer

Butuh Node.js 22+.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di folder dist/
```

## Deploy ke Cloudflare Pages

1. Login ke dashboard Cloudflare, lalu buka **Workers & Pages → Create → Pages → Connect to Git**.
2. Pilih repo ini.
3. Isi pengaturan build:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - Environment variable (opsional): `NODE_VERSION` = `22`
4. Klik **Save and Deploy**. Setelah itu, setiap push ke branch `main` akan otomatis ter-deploy.
5. Pasang domain: buka **Custom domains → Set up a custom domain**.

## Struktur folder

```
src/
  data/site.ts        ← konten situs
  pages/index.astro   ← halaman utama (semua section)
  pages/404.astro
  components/         ← Header, Footer, Logo, Icon
  layouts/Layout.astro← <head>, SEO, schema, script animasi
  styles/global.css   ← tema warna & font
public/               ← logo (brand/), favicon, og-image, robots.txt, _headers
```

## Foto

- `public/images/portfolio/`: model analisis struktur dari proyek asli (dipotong dari feed Instagram @jasastruktur.str). Untuk kualitas lebih tajam, ganti dengan file gambar aslinya (rasio 4:3, minimal 800×600 px).
- `public/images/testimoni/`: foto serah terima proyek Bapak Paul dan foto pengecoran proyek di Kartosuro.
- Foto lain (hero, tentang kami, layanan, CTA) adalah foto stok dari [Pexels](https://www.pexels.com) (Pexels License: gratis untuk komersial, tanpa wajib atribusi), diberi color grading hangat agar selaras dengan logo.

| File | ID foto Pexels |
|---|---|
| hero, hero-mobile | 34637957 |
| about | 8961133 |
| cta | 2314022 |
| svc-gedung / baja / pondasi / ded / audit / pbg | 14169558 / 29274538 / 2314022 / 8482821 / 1216589 / 8482865 |
