import './ts-guard.mjs'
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
const outline = JSON.parse(read('../src/data/book-outline.json'));
assert.equal(byline.length, 6);
assert.equal(outline.length, 4);
const headings = [];
for (const { chapters, ...part } of outline) {
  assert.equal(chapters.length, 4);
  headings.push(part, ...chapters);
}
const bookText = [...byline, ...headings];
for (const item of bookText) {
  assert.deepEqual(Object.keys(item).sort(), ['en', 'zh']);
  assert.ok(item.zh.trim() && item.en.trim());
  assert.match(item.zh, /\p{Script=Han}/u);
  assert.doesNotMatch(item.en, /\p{Script=Han}/u);
}
const localized = (items, lang) => items.map(item => item[lang]);
const limited = bookText.flatMap(({ zh, en }) => [zh, en]);
assert.equal(new Set(limited).size, limited.length);
const normalizeSpaces = text => text.replace(/&nbsp;|&#160;|&#xa0;|\u00a0/gi, ' ');
const bylineElement = /<span class="byline-names" lang="(zh-CN|en)"[^>]*>([^<]+)<\/span>/;
const titleElement = /<span class="outline-title"[^>]*>([^<]+)<\/span>/g;
const chapterNumber = /<span class="chapter-number"[^>]*>([^<]+)<\/span>/g;
const bookPages = new Set(['book/index.html', 'en/book/index.html']);
function checkBookPage(html, path) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  const en = path.startsWith('en/');
  const lang = en ? 'en' : 'zh';
  const credit = main?.match(bylineElement);
  assert.equal(credit?.[1], en ? 'en' : 'zh-CN', path);
  assert.equal(credit[2], localized(byline, lang).join(en ? ', ' : '、'), path);
  const groups = [...main.matchAll(/<section class="outline-part"[^>]*>([\s\S]*?)<\/section>/g)];
  assert.equal(groups.length, outline.length, path);
  for (const [index, group] of groups.entries()) {
    const part = outline[index];
    const titles = [...group[1].matchAll(titleElement)].map(match => match[1]);
    assert.deepEqual(titles, localized([part, ...part.chapters], lang), path);
    const numbers = [...group[1].matchAll(chapterNumber)].map(match => match[1]);
    const start = index * 4 + 1;
    assert.deepEqual(numbers, part.chapters.map((_, i) => en ? 'Chapter ' + (start + i) : '第 ' + (start + i) + ' 章'), path);
    assert.equal(group[1].match(/<li\b/g)?.length, 4, path);
    assert.doesNotMatch(group[1], /<(?:a|p|details|h[4-6]|ul|img)\b/i, path);
  }
  // Exclude only the verified credits, headings and numbers from the privacy scan.
  return html.replace(main, main.replace(bylineElement, '').replace(/<section class="outline-part"[^>]*>[\s\S]*?<\/section>/g,
    group => group.replace(titleElement, '').replace(chapterNumber, '')));
}
const bookRemainders = new Map([...bookPages].map(path => [path, checkBookPage(normalizeSpaces(read(path)), path)]));
for (const prefix of ['', 'en/']) {
  const html=read(prefix+'announcements/index.html');
  const lang=prefix?'en':'zh';
  const creditNames = people=>localized(people,lang).join(prefix?', ':'、');
  const trio=creditNames([byline[2],byline[0],byline[1]]);
  const all=[creditNames(byline),trio,trio];
  for(const slug of ['', 'books/', 'book/', 'gis-agents/', 'studio-guide/', 'announcements/']){
    const path=prefix+slug+'index.html';
    const body=bookRemainders.get(path)??normalizeSpaces(read(path));
    const credit=/<span class="series-credit"[^>]*>([^<]+)<\/span>/g;
    const expected=slug==='announcements/'?[]:slug==='book/'?all:['gis-agents/','studio-guide/'].includes(slug)?[trio,...all]:[...all,...all];
    assert.deepEqual([...body.matchAll(credit)].map(m=>m[1]),expected,path);
    assert.equal(body.includes('id="cover-reader"'),slug!=='announcements/',path);
    bookRemainders.set(path,body.replace(credit,''));
    if(slug){
      const share=slug==='announcements/'?'books':slug.slice(0,-1);
      const image='images/series/share-'+share+(prefix?'-en':'')+'.jpg';
      assert.ok(files.has(image)&&body.includes(image),image);
    }
  }
  for (const id of ['01','02','03']) {
    assert.ok(html.includes('id="series-01-'+id+'"'));
    for (const width of [480,1200]) assert.ok(files.has('images/series/'+id+'-'+width+'.webp'));
  }
  assert.ok(read(prefix+'search/index.html').includes(prefix?'Spatiotemporal Agent Design':'时空智能体开发设计与实践'));
}
for (const path of files) {
  if (!/\.(html|js|json|xml|svg|txt|css)$/i.test(path)) continue;
  const text = read(path);
  if (path.startsWith('en/')) assert.ok(!/\p{Script=Han}/u.test(text.replace(/<a class="lang-link"[^>]*>[^<]*(?:<svg[\s\S]*?<\/svg>)?\s*<span lang="zh-CN"[^>]*>中文<\/span>\s*<\/a>/, '')), 'Chinese in English output: ' + path);
  let rest = bookRemainders.get(path) ?? normalizeSpaces(text);
  if(path.endsWith('.html') && rest.includes('<footer')){
    const credit=path.startsWith('en/')?'Copyright © 2026 Wang Xuegong, Guo Tao and Bai Jie. All rights reserved.':'© 2026 王学恭、郭涛、白洁。保留所有权利。';
    const mark=rest.match(/<footer\b[\s\S]*?<span class="software-credit"[^>]*>([^<]+)<\/span>/);
    assert.equal(mark?.[1],credit,path);
    const maintainer=path.startsWith('en/')?'Website maintainer Guo Tao':'官网维护者 郭涛';
    const signature=rest.match(/<footer\b[\s\S]*?<span class="maintainer"[^>]*>([^<]+)<\/span>/);
    assert.equal(signature?.[1],maintainer,path);
    rest=rest.replace(signature[0],()=>signature[0].replace(maintainer,''));
    rest=rest.replace(mark[0].replace(maintainer,''),()=>mark[0].replace(maintainer,'').replace(credit,''));
  }
  assert.ok(!limited.some(value => rest.includes(value)), 'Unexpected book details in ' + path);
}
if (site.bookStatus === 'writing') {
  // Never embed unpublished text in the checks.
  const bookAsset = /(?:book[-_]?cover|manuscript|chapter[-_]?\d|\.epub$|\.docx?$|\.pdf$)/i;
  const restricted = /bookParts|chapterCount|bookSubmission|bookPublication|bookIntroduction|toc-part|geoagent-book-cover|随书实验|作者[：:]|出版社[：:]|书稿正文下载|出版社信息|计划提交|计划出版|暂定封面|预计出版|\d+\s*(?:万字|页|章|chapters\b|pages\b)|第\s*[一二三四五六七八九十\d]+\s*[章节]|\bChapter\s+\d+\b|\b\d+\.\d+\.\d+\s+[\p{Script=Han}]|20\d\d年\d+月|(?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d|provisional cover|["']@type["']\s*:\s*["']Book["']|["'](?:author|authors|publisher|isbn)["']\s*:/iu;
  for (const name of files) {
    assert.ok(!bookAsset.test(name), 'Review private asset: ' + name);
    if (/\.(html|js|json|xml|svg|txt)$/i.test(name)) {
      assert.ok(!restricted.test(bookRemainders.get(name) ?? read(name)), 'Review pre-publication content in ' + name);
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
assert.equal(site.name,'GeoAgentBuddy');
for(const locale of ['', 'en/']){
  const download=read(locale+'download/index.html');
  for(const cmd of ['geoagent eula','geoagent license-accept'])assert.ok(download.includes(cmd),locale+cmd);
  assert.ok(read(locale+'license/index.html').includes(locale?'First use and shared computers':'首次使用与共享电脑'));
}
const screens = [...files].filter(f => /^images\/education-[a-z-]+\.svg$/.test(f));
assert.equal(screens.length,5);
for (const f of screens) {
  const svg=read(f);
  assert.ok(svg.includes('>GeoAgentBuddy Education</text>') && svg.includes('data:image/svg+xml;base64,') && svg.includes('clip-path="url(#workspace)"'),f);
  for (const lang of ['', 'en/']) assert.ok(read(lang+'screens/index.html').includes(f),f);
}
for(const f of files) {
  if (/\.(html|json|xml|svg)$/.test(f)) assert.ok(!/GeoAgentBuddy Studio|GeoAgentBuddy (Education Education|Enterprise Enterprise)/.test(read(f)),f);
}
for (const [key,name] of [['EDUCATION','GeoAgentBuddy Education'],['COMMERCIAL','GeoAgentBuddy Enterprise']]) {
  for(const lang of ['ZH','EN']) {
    const title=read('../src/legal/EULA-'+key+'-'+lang+'.md').split(/\r?\n/)[0].slice(2);
    assert.ok(title.startsWith(name+' '),title);
    assert.ok(read((lang==='EN'?'en/':'')+'license/index.html').includes(title),title);
  }
}
assert.equal(site.softwareLicense,'Proprietary');
assert.equal(site.websiteLicense,'Apache License 2.0');
for(const locale of ['','en/']){
  const terms=read(locale+'license/index.html');
  for(const key of ['education','commercial']){
    assert.ok(terms.includes('id="'+key+'"'));
    const original=read('../src/legal/EULA-'+key.toUpperCase()+'-'+(locale?'EN':'ZH')+'.md');
    for(const block of original.trim().split(/\r?\n\s*\r?\n/)){
      assert.ok(terms.replace(/<[^>]*>/g,'').includes(block.replace(/^#+ /,'').replaceAll('**','')),key+' incomplete');
    }
  }
}
assert.deepEqual(site.products,release.products);
assert.deepEqual(site.products.map(p=>[p.name,p.role]),[["GeoAgentBuddy Education","教育版"],["GeoAgentBuddy Enterprise","企业版"],["GeoAgentBuddy CLI","命令行工具"],["GeoAgentBuddy SDK","二次开发工具包"],["GeoAgentBuddy Server","服务端"],["GeoAgentBuddy Cloud","云服务"]]);
for(const lang of ['','en/']){
  const family=read(lang+'editions/index.html');
  for(const p of site.products){
    assert.ok(family.includes(p.name)&&family.includes(lang?p.roleEn:p.role));
    assert.equal(p.status,['GeoAgentBuddy SDK','GeoAgentBuddy Cloud'].includes(p.name)?'planned':'development');
  }
}
assert.deepEqual(site.plannedEditions, ['Education', 'Enterprise']);
assert.deepEqual(release.plannedEditions, site.plannedEditions);
for (const prefix of ['', 'en/']) {
  const comparison = read(prefix + 'editions/index.html');
  for (const label of prefix ? ['Education', 'Enterprise', 'Neither has been released'] : ['免费教育版', '商业企业版', '均尚未发布']) {
    assert.ok(comparison.includes(label), label);
  }
}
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
  const destinations=['GeoAgentNEXT/'+(en?'en.html':''),'EonLociDB-website/'+(en?'en/':''),'EonLociMap-website/'+(en?'en/':'')].map(slug=>'https://guotao0628.github.io/'+slug);
  for(const href of destinations)for(const part of [navigation,footer]){
    const matches=(part.match(/<a [^>]+>/g)??[]).filter(tag=>tag.includes('href="'+href+'"'));
    assert.equal(matches.length,1,path+' '+href);
    assert.ok(matches[0].includes('target="_blank"')&&matches[0].includes('rel="noopener noreferrer"'),path);
  }
  assert.ok(footer.includes('href="' + localePath + 'rss.xml"'), path);
  assert.ok(footer.includes('href="' + localePath + 'updates/#history"'), path);
  assert.match(footer, /href="mailto:[^"]+"/);
  assert.match(footer, /href="#top"/);
  const content = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(content, path);
  const headings = [...content.matchAll(/<h([1-6])\b/g)].map(m => Number(m[1]));
  assert.equal(headings[0], 1, path);
  headings.slice(1).forEach((level,i) => assert.ok(level <= headings[i]+1, path+' heading jump'));
  for (const code of ['zh-CN','en','x-default']) {
    const routePath = preferred.slice(root.href.length).replace(/^en\//,'');
    const href = new URL((code === 'en' ? 'en/' : '') + routePath, root).href;
    assert.ok(html.includes('hreflang="'+code+'" href="'+href+'"'), path + ' alternate ' + code);
  }
  if (!en) assert.doesNotMatch(content, /FUTURE RELEASE GUIDE|LAB 0\d|>development<|PUBLIC ROADMAP|GEOSPATIAL FOUNDATION MODELS/i, path);
  for (const [, ref] of html.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)) {
    const target = new URL(ref, url);
    // Separate GitHub Pages project on the same host.
    if (destinations.includes(ref)) continue;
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
  assert.equal(home.match(/geoagent-scene-[a-z]+\.webp/g)?.length, 3);
  assert.equal(page('applications').match(/class="scenario-card"/g)?.length, 6);
  assert.ok(page('book').includes('class="book-notice"'));
  assert.ok(page('book').includes('id="outline"'));
  assert.ok(page('resources').includes('book/#outline'));
  for (const html of [home, page('software'), page('screens')]) assert.match(html, /<dialog /);
  assert.equal(page('screens').match(/class="preview-image"/g)?.length, 5);
  assert.equal(page('editions').match(/scope="row"/g)?.length,17);
  assert.ok(page('workflow').includes('data-experiment'));
  for(const id of ['01','02','03']){
    assert.ok(page('books').includes('id="volume-'+id+'"'));
    assert.ok(home.includes('data-volume="'+id+'"'));
  }
  assert.ok(home.includes('class="hero-books"'));
  assert.ok(home.indexOf('id="book"')<home.indexOf('id="features"'));
  assert.ok(home.indexOf('id="ecosystem"')>home.indexOf('id="software"') && home.indexOf('id="ecosystem"')<home.indexOf('id="book"'));
  assert.ok(home.match(/<section class="portal-hero"[\s\S]*?<\/section>/)?.[0].includes('EonLociDB-website/'));
  assert.equal(page('ecosystem').match(/"@type":"SoftwareApplication"/g)?.length,3);
  assert.ok(page('search').includes('data-search-path="eonlocidb"'));
  const entry=page('search').match(/data-search-path="gis-agents" data-search-item="([^"]+)"/)?.[1];
  for(const term of lang?['Requirements analysis','Architecture design','Coding','Software testing','Quality assessment','Deployment and operations']:['需求分析','架构设计','代码编写','软件测试','质量评估','部署运维']){
    assert.ok(entry?.includes(term)&&page('gis-agents').includes(term),term);
  }
  for(const route of ['book','gis-agents','studio-guide']){
    assert.ok(page('search').includes('data-search-path="'+route+'"'));
    assert.ok(page(route).includes('id="cover-reader"'));
  }
  for (const term of ['HTML','Markdown','GeoAI',lang?'knowledge base':'知识库',lang?'multi-agent':'多智能体']) {
    assert.ok([...page('search').matchAll(/data-search-item="([^"]+)"/g)].some(m=>m[1].toLowerCase().includes(term.toLowerCase())),term);
  }
  const feed = read(lang + 'rss.xml');
  assert.ok(feed.includes('<link>' + new URL(lang, root) + '</link>'));
  assert.ok(feed.includes('v' + version));
  const updates = page('updates');
  for (const html of [home, updates]) {
    const states = [...html.matchAll(/<li\b[^>]*data-state="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(states, ['current', 'validation', 'current', 'planned', 'planned', 'undated']);
    const planned = [...html.matchAll(/<li\b[^>]*data-state="planned"[^>]*>([\s\S]*?)<\/li>/g)];
    assert.match(planned[0][1], lang ? /Education/ : /免费教育版/);
    assert.match(planned[1][1], lang ? /Enterprise/ : /商业企业版/);
  }
  assert.ok(updates.includes('id="v' + version + '"'));
  const newsCount = page('announcements').match(/<article\b[^>]*data-category=/g)?.length;
  assert.ok(newsCount && feed.includes('announcements/#series-01'));
  assert.equal(updates.match(/<details\b[^>]*id="v[\d.]+"/g)?.length + newsCount, feed.match(/<item>/g)?.length);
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
