// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio para canonical, Open Graph, sitemap y robots. En Vercel se toma del proyecto
// (o de SITE_URL si usas un dominio propio).
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = process.env.SITE_URL ?? (host ? `https://${host}` : 'https://houselights.example');

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
