// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Ganti dengan domain asli setelah terhubung ke Cloudflare Pages
export default defineConfig({
  site: 'https://jackstructure.com',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US', zh: 'zh-CN' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  // assetsInlineLimit 0: script dikeluarkan sebagai file terpisah agar CSP bisa ketat
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
