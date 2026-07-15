// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Docelowy adres (Vercel) — używany do sitemap, kanonicznych URL i tagów SEO.
  // Gdy dojdzie własna domena, wystarczy podmienić tu i w public/robots.txt.
  site: 'https://trzeszyn26.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
