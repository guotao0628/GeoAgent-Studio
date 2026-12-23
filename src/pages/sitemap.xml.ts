export const prerender = true;

const routes = ['/', '/book/', '/software/', '/docs/', '/updates/', '/resources/', '/features/', '/architecture/', '/screens/', '/workflow/', '/practice/', '/faq/', '/search/', '/download/', '/security/', '/license/', '/en/', '/en/book/', '/en/software/', '/en/docs/', '/en/updates/', '/en/resources/', '/en/features/', '/en/architecture/', '/en/screens/', '/en/workflow/', '/en/practice/', '/en/faq/', '/en/search/', '/en/download/', '/en/security/', '/en/license/'];

export function GET() {
  const origin = import.meta.env.SITE_ORIGIN || 'http://127.0.0.1:4324';
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((route) => `<url><loc>${origin}${base}${route}</loc></url>`).join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
