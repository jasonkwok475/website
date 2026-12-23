import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The deploy workflow overrides `site` and `base` with the live GitHub Pages address.
  site: 'https://www.jasonkwok.net',
  integrations: [react(), sitemap()],
});
