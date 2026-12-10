import { defineConfig } from 'astro/config';

// SITE_URL / BASE_PATH дозволяють зібрати сайт як для власного домену (за замовчуванням),
// так і для превʼю на GitHub Pages (BASE_PATH=/komis).
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.komis.com.ua',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
});
