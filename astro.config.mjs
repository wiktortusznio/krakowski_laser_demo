// @ts-check
import { defineConfig } from 'astro/config';

// SITE / BASE pozwalają opublikować podgląd pod podkatalogiem (np. GitHub Pages).
// Docelowo: SITE=https://krakowskilaser.pl, BASE=/
export default defineConfig({
  site: process.env.SITE ?? 'https://krakowskilaser.pl',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always', format: 'directory' },
  compressHTML: true,
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
