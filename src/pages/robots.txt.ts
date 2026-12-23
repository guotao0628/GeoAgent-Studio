export const prerender = true;

export function GET() {
  const origin = import.meta.env.SITE_ORIGIN || 'http://127.0.0.1:4324';
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}${base}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
