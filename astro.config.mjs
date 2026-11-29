// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Ganti dengan domain asli setelah terhubung ke Cloudflare Pages
export default defineConfig({
  site: 'https://jackstructure.com',
  integrations: [sitemap()],
  // assetsInlineLimit 0: script dikeluarkan sebagai file terpisah agar CSP bisa ketat
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
