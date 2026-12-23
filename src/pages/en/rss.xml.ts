export const prerender = true;

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>GeoAgent Studio</title><link>/en/</link><description>Companion portal for Introduction to Geospatial Spatiotemporal Foundation Models</description></channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
