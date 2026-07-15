// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: podmień na docelową domenę (potrzebne do sitemap i tagów SEO)
  site: 'https://trzeszyn26.pl',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
