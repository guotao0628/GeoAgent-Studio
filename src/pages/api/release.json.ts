export const prerender = true;
import { siteMeta } from '../../data/site';

export function GET() {
  return new Response(JSON.stringify({
    websiteVersion: siteMeta.version,
    softwareVersion: `Core ${siteMeta.coreVersion} (development)`,
    platform: 'Windows x64',
    packages: [],
    plannedPackages: ['installer', 'portable', 'cli'],
    linux: { status: 'planned', note: 'Linux version will be released in a later phase.' },
    stage: siteMeta.stage,
    bookStatus: siteMeta.bookStatus,
    softwareStatus: siteMeta.softwareStatus,
    releaseStatus: siteMeta.releaseStatus,
    updatedAt: siteMeta.updatedAt,
    maintainer: siteMeta.maintainer,
    contact: siteMeta.contact,
    download: null,
    note: 'The book is being written and GeoAgent Studio is in development. No official installer, portable package or CLI release is available yet.',
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

