import type { APIRoute } from 'astro';
import { site as config } from '@/config/site';
import { getWikiPages } from '@/data/wiki';

export const GET: APIRoute = async ({ site }) => {
  const paths = ['/', config.themeCreator, '/wiki/', ...(await getWikiPages()).map(({ href }) => href)];
  const urls = paths.map((path) => `  <url>\n    <loc>${new URL(path, site).href}</loc>\n  </url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
