export const prerender = true;

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>GeoAgent Studio</title><link>/</link><description>GeoAgent Studio 产品与《地理时空大模型导论》配套书稿官方网站</description></channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

