// Static Astro image endpoint.
import { readFileSync } from 'node:fs';
import { conceptScreens } from '../../data/screens';
import { products } from '../../data/site';

export function getStaticPaths() {
  return conceptScreens.map(({image}) => ({ params: { screen: image.slice(0, -4) } }));
}

// Compile one self-contained screen for thumbnails, fullscreen, and direct links.
export const GET: import('astro').APIRoute = ({params}) => {
  if(!params.screen)return new Response(null,{status:404});
  const id = params.screen.slice('education-'.length);
  const source = id === 'workspace' ? 'studio-concept' : id;
  const panel = readFileSync('brand/screens/' + source + '.webp').toString('base64');
  const logo = readFileSync('public/brand/geoagent-mark.svg').toString('base64');
  const name = products[0].name;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941" role="img">
<title>${name} · ${id}</title>
<defs><clipPath id="workspace"><path d="M316 0H1672V941H0V54H316Z"/></clipPath></defs>
<rect width="317" height="55" fill="#0c2435"/>
<image width="1672" height="941" clip-path="url(#workspace)" href="data:image/webp;base64,${panel}"/>
<image x="13" y="6" width="43" height="43" href="data:image/svg+xml;base64,${logo}"/>
<text x="63" y="34" font-family="Segoe UI,Arial,sans-serif" font-size="19" font-weight="700" fill="#f2f9ff" textLength="237" lengthAdjust="spacingAndGlyphs">${name}</text>
</svg>`;
  return new Response(svg, {headers:{'Content-Type':'image/svg+xml; charset=utf-8'}});
};
