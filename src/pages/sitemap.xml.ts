import { sectionNames } from '../data/sections';
import { siteRoot } from '../data/site';

export const prerender = true;

export function GET() {
  // The legacy downloads/ alias points to download/ as its canonical URL.
  const pages = ['', ...sectionNames.filter(name => name !== 'downloads').map(name => name + '/'), 'license/'];
  const urls = ['', 'en/'].flatMap(lang => pages.map(page =>
    `<url><loc>${new URL(lang + page, siteRoot)}</loc></url>`
  ));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
