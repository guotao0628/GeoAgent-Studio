export const prerender = true;
import { products, siteMeta } from '../../data/site';

export function GET() {
  return new Response(JSON.stringify({
    name: siteMeta.name,
    book: siteMeta.bookTitle,
    version: siteMeta.version,
    language: ['zh-CN', 'en'],
    status: siteMeta.stage,
    bookStatus: siteMeta.bookStatus,
    softwareStatus: siteMeta.softwareStatus,
    softwareLicense:siteMeta.softwareLicense,
    websiteLicense:siteMeta.websiteLicense,
    products: products.map(({name,role,roleEn,status})=>({name,role,roleEn,status})),
    plannedEditions: siteMeta.plannedEditions,
    releaseStatus: siteMeta.releaseStatus,
    updatedAt: siteMeta.updatedAt,
    contact: siteMeta.contact,
    primaryPlatform: siteMeta.primaryPlatform,
    packageFormats: siteMeta.packageFormats,
    linuxStatus: siteMeta.linuxStatus,
    githubOwnerUrl: siteMeta.githubOwnerUrl,
    githubRepoUrl: siteMeta.githubRepoUrl,
    suggestedRepository: siteMeta.suggestedRepository,
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

