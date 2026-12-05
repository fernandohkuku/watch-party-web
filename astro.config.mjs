// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PLACEHOLDER: cambia este dominio por el real antes de publicar.
// Afecta a canonical, Open Graph, sitemap y robots.
const SITE = 'https://watch-party.example';

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
