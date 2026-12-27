// Run after an Astro build, with either the local or GitHub Pages base path.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const files = new Set(readdirSync(dist, { recursive: true }).map(path => path.replaceAll('\\', '/')));
const read = path => readFileSync(join(dist, path), 'utf8');
const canonical = html => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const root = new URL(canonical(read('index.html')));
const site = JSON.parse(read('api/site.json'));
const version = site.version;
const release = JSON.parse(read('api/release.json'));
const byline = JSON.parse(read('../src/data/book-byline.json'));
assert.equal(byline.length, 6);
assert.equal(new Set(byline).size, byline.length);
const bylineElement = /<span class="byline-names" lang="zh-CN"[^>]*>([^<]+)<\/span>/;
const bookPages = new Set(['book/index.html', 'en/book/index.html']);
for (const path of bookPages) {
  const main = read(path).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.equal(main?.match(bylineElement)?.[1], byline.join(path.startsWith('en/') ? ', ' : '、'), path);
}
for (const path of files) {
  if (!/\.(html|js|json|xml|svg|txt|css)$/i.test(path)) continue;
  const text = bookPages.has(path) ? read(path).replace(bylineElement, '') : read(path);
  assert.ok(!byline.some(name => text.includes(name)), 'Unexpected book credit in ' + path);
}
if (site.bookStatus === 'writing') {
  // Do not copy private names, dates or headings into these tests.
  const bookAsset = /(?:book[-_]?cover|manuscript|chapter[-_]?\d|\.epub$|\.docx?$|\.pdf$)/i;
  const restricted = /bookParts|chapterCount|bookSubmission|bookPublication|bookIntroduction|toc-part|geoagent-book-cover|章节目录|书稿目录|随书实验|作者[：:]|出版社[：:]|图书目录|书稿正文下载|出版社信息|计划提交|计划出版|暂定封面|预计出版|\d+\s*(?:万字|页|章|chapters\b|pages\b)|第[一二三四五六七八九十\d]+章|20\d\d年\d+月|(?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d|table of contents|provisional cover|["']@type["']\s*:\s*["']Book["']|["'](?:author|authors|publisher|isbn)["']\s*:/iu;
  for (const name of files) {
    assert.ok(!bookAsset.test(name), 'Review private asset: ' + name);
    if (/\.(html|js|json|xml|svg|txt)$/i.test(name)) {
      assert.ok(!restricted.test(read(name)), 'Review pre-publication content in ' + name);
    }
  }
  const sourceFiles = readdirSync(join(dist, '../src'), { recursive: true })
    .filter(path => /\.(ts|astro|js|vue|json|md)$/i.test(path))
    .map(path => 'src/' + path.replaceAll('\\', '/'));
  for (const file of ['README.md', ...sourceFiles]) {
    assert.ok(!restricted.test(read('../' + file)), 'Review public source: ' + file);
  }
  assert.equal(site.bookStatus, release.bookStatus);
  assert.ok(!sourceFiles.includes('src/data/book.ts'), 'Keep manuscript data outside the public repository');
}
if (site.releaseStatus === 'not-released') {
  assert.equal(release.download, null);
  assert.deepEqual(release.packages, []);
  assert.equal(release.releaseStatus, site.releaseStatus);
  assert.ok(![...files].some(file => /\.(exe|msi|zip|7z)$/i.test(file)));
}
assert.equal(release.websiteVersion, version);
assert.ok(read('robots.txt').includes('Sitemap: ' + new URL('sitemap.xml', root)));
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pages = [...files].filter(path => path.endsWith('index.html'));
const expected = new Set();
let links = 0;

for (const path of pages) {
  const html = read(path);
  const route = path.slice(0, -'index.html'.length);
  const en = route.startsWith('en/');
  const counterpart = en ? route.slice(3) : 'en/' + route;
  const url = new URL(route, root);
  const preferred = new URL(route.replace(/^((?:en\/)?)downloads\/$/, '$1download/'), root).href;
  expected.add(preferred);
  assert.equal(canonical(html), preferred, path);
  assert.ok(html.includes('lang="' + (en ? 'en' : 'zh-CN') + '"'), path);
  assert.ok(html.includes('class="lang-link" href="' + root.pathname + counterpart + '"'), path);
  const navigation = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(navigation && footer, path);
  const localePath = root.pathname + (en ? 'en/' : '');
  const current = [...navigation.matchAll(/<a\b[^>]+aria-current="page"[^>]*>/g)];
  assert.equal(current.length, 1, path);
  assert.ok(current[0][0].includes('href="' + new URL(preferred).pathname + '"'), path);
  assert.ok(footer.includes('v' + version), path);
  assert.ok(footer.includes('href="' + localePath + 'rss.xml"'), path);
  assert.ok(footer.includes('href="' + localePath + 'updates/#history"'), path);
  assert.match(footer, /href="mailto:[^"]+"/);
  assert.match(footer, /href="#top"/);
  if (en) assert.doesNotMatch(footer, /[\u3400-\u9fff]/u, path);
  const content = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(content, path);
  if (en) assert.doesNotMatch(bookPages.has(path) ? content.replace(bylineElement, '') : content, /[\u3400-\u9fff]/u, path);
  else assert.doesNotMatch(content, /FUTURE RELEASE GUIDE|LAB 0\d|>development<|PUBLIC ROADMAP|GEOSPATIAL FOUNDATION MODELS/i, path);
  for (const [, ref] of html.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)) {
    const target = new URL(ref, url);
    if (target.origin !== root.origin) continue;
    assert.ok(target.pathname.startsWith(root.pathname), path + ' escapes site base: ' + ref);
    const file = target.pathname.slice(root.pathname.length) + (target.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(files.has(file), path + ' links to missing file: ' + ref);
    if (target.hash) assert.ok(read(file).includes('id="' + target.hash.slice(1) + '"'), path + ' missing ' + ref);
    links++;
  }
}
assert.deepEqual(sitemap.sort(), [...expected].sort());
for (const lang of ['', 'en/']) {
  const page = section => read(lang + section + '/index.html');
  const home = read(lang + 'index.html');
  const slides = home.match(/<img [^>]*class="portal-hero-background-image"[^>]*>/g) ?? [];
  assert.equal(slides.length, 3);
  assert.equal(slides.filter(tag => /\ssrc=/.test(tag)).length, 1);
  assert.match(slides[0], /fetchpriority="high"/);
  assert.ok(slides.every(tag => /data-src="[^"]+\.webp"/.test(tag)));
  assert.equal(home.match(/class="value-card"/g)?.length, 6);
  assert.equal(home.match(/geoagent-scene-[a-z]+\.webp/g)?.length, 6);
  assert.equal(page('applications').match(/class="scenario-card"/g)?.length, 6);
  assert.ok(page('book').includes('class="book-notice"'));
  assert.ok(!page('book').includes('class="full-toc"'));
  for (const html of [home, page('software'), page('screens')]) assert.match(html, /<dialog /);
  assert.equal(page('screens').match(/class="preview-image"/g)?.length, 5);
  const feed = read(lang + 'rss.xml');
  assert.ok(feed.includes('<link>' + new URL(lang, root) + '</link>'));
  assert.ok(feed.includes('v' + version));
  const updates = page('updates');
  for (const html of [home, updates]) {
    const states = [...html.matchAll(/<li\b[^>]*data-state="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(states, ['current', 'validation', 'validation', 'validation', 'current', 'planned', 'undated']);
  }
  assert.ok(updates.includes('id="v' + version + '"'));
  assert.equal(updates.match(/<details\b[^>]*id="v[\d.]+"/g)?.length, feed.match(/<item>/g)?.length);
  assert.match(page('search'), /<input [^>]*id="site-search"/);
  assert.match(page('search'), /data-search-item="[^"]*CLI/);
  assert.match(page('search'), /data-search-item="[^"]*NDVI/);
  assert.doesNotMatch(page('search'), /<script>\{`const input/);
  assert.match(page('faq'), /class="[^"]*faq-list"[^>]*>\s*<details/);
  assert.match(page('screens'), /class="screen-gallery"/);
  assert.match(page('architecture'), /data-architecture-node="workbench"/);
  for (const name of ['download', 'downloads']) {
    assert.equal(page(name).match(/<button [^>]*disabled/g)?.length, 3, name);
  }
}
console.log(`Website v${version}: ${pages.length} pages, ${links} internal references, ${sitemap.length} sitemap entries, both feeds passed.`);
