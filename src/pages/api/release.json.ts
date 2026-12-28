export const prerender = true;
import { siteMeta } from '../../data/site';

export function GET() {
  return new Response(JSON.stringify({
    websiteVersion: siteMeta.version,
    softwareVersion: 'development preview (not released)',
    platform: siteMeta.primaryPlatform,
    packages: [],
    plannedPackages: ['installer', 'portable', 'cli'],
    linux: { status: 'planned', note: 'Linux support is planned. No release date has been set.' },
    stage: siteMeta.stage,
    bookStatus: siteMeta.bookStatus,
    softwareStatus: siteMeta.softwareStatus,
    plannedEditions: siteMeta.plannedEditions,
    releaseStatus: siteMeta.releaseStatus,
    updatedAt: siteMeta.updatedAt,
    contact: siteMeta.contact,
    download: null,
    note: 'GeoAgent Studio is in development. No official installer, portable package or CLI release is available yet.',
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

