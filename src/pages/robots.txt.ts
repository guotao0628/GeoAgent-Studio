import { siteRoot } from '../data/site';

export const prerender = true;

export function GET() {
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', siteRoot)}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
