export const prerender = true;
import { siteMeta } from '../../data/site';

export function GET() {
  return new Response(JSON.stringify({
    websiteVersion: siteMeta.version,
    softwareVersion: '0.1.0',
    platform: 'Windows x64',
    packages: ['installer', 'portable'],
    linux: { status: 'planned', note: 'Linux version will be released in a later phase.' },
    stage: siteMeta.stage,
    updatedAt: siteMeta.updatedAt,
    maintainer: siteMeta.maintainer,
    contact: siteMeta.contact,
    download: null,
    note: 'The first release targets Windows. Linux support will follow in a later release.',
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

