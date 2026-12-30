// Index rendered public text only. Keep the book entry limited to its approved preview.
import { readFileSync, writeFileSync } from 'node:fs';
for (const locale of ['', 'en/']) {
  const file = slug => new URL('../dist/' + locale + slug + '/index.html', import.meta.url);
  const search = readFileSync(file('search'), 'utf8');
  const indexed = search.replace(/data-search-path="([\w-]+)" data-search-item="([^"]*)"/g, (tag, slug, keywords) => {
    if (['eonlocidb','eonlocimap','geoagentnext','book','gis-agents','studio-guide'].includes(slug)) return tag;
    const html = readFileSync(file(slug), 'utf8');
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    if (!main) throw Error('Missing public page: ' + slug);
    const body = main.replace(/<span class="series-credit"[^>]*>[^<]*<\/span>/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().replaceAll('"', '&quot;');
    return 'data-search-path="' + slug + '" data-search-item="' + keywords + ' ' + body + '"';
  });
  writeFileSync(file('search'), indexed);
}
