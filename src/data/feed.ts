import { getAnnouncements } from './announcements';
import { releases } from './releases';
import { siteRoot } from './site';

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function websiteFeed(en: boolean) {
  const home = en ? new URL('en/', siteRoot) : siteRoot;
  const updates = new URL('updates/', home);
  const description = en ? 'GeoAgent Studio website updates' : 'GeoAgent Studio 官网更新记录';
  const news = getAnnouncements(en).issues.map(issue => {
    const link = new URL('announcements/#'+issue.id, home);
    return { date:issue.date, xml:`<item>
      <title>${escapeXml(issue.title)}</title>
      <link>${link}</link><guid>${link}</guid>
      <description>${escapeXml(issue.intro)}</description>
      <pubDate>${new Date(issue.date).toUTCString()}</pubDate>
    </item>` };
  });
  const items = releases.map(release => {
    const title = en ? release.titleEn : release.title;
    return { date:release.date, xml:`<item>
      <title>${en ? 'Website' : '官网'} v${release.version} · ${escapeXml(title)}</title>
      <link>${updates}</link>
      <guid isPermaLink="false">${updates}#v${release.version}</guid>
      <pubDate>${new Date(release.date).toUTCString()}</pubDate>
    </item>` };
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>GeoAgent Studio</title>
  <link>${home}</link>
  <description>${description}</description>
  <language>${en ? 'en' : 'zh-CN'}</language>
  ${[...news,...items].sort((a,b)=>b.date.localeCompare(a.date)).map(item=>item.xml).join('\n')}
</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
