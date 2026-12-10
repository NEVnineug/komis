import type { APIRoute } from 'astro';
import { cars } from '../lib/util';

// Усі статичні сторінки збираються з файлової системи на етапі збірки.
const pages = Object.keys(import.meta.glob('./**/index.astro'))
  .map((p) => p.replace(/^\.\//, '/').replace(/index\.astro$/, ''))
  .filter((p) => !p.includes('['))
  .filter((p) => p !== '/customs-calc/');

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const urls = [...pages, ...cars.map((c) => `/catalog/${c.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((p) => `  <url><loc>${new URL(base + p, site).href}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
