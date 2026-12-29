export const prerender = true;
import { products, siteMeta } from '../../data/site';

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
    softwareLicense:siteMeta.softwareLicense,
    websiteLicense:siteMeta.websiteLicense,
    products: products.map(({name,role,roleEn,status})=>({name,role,roleEn,status})),
    plannedEditions: siteMeta.plannedEditions,
    releaseStatus: siteMeta.releaseStatus,
    updatedAt: siteMeta.updatedAt,
    contact: siteMeta.contact,
    download: null,
    note: 'GeoAgentBuddy is in development. No official installer, portable package or CLI release is available yet.',
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

