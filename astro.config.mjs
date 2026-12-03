// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://dutlwz.github.io',
  base: '/dalian-screen-notes/',
  integrations: [sitemap()],
});
