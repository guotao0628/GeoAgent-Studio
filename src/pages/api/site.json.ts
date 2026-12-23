export const prerender = true;
import { siteMeta } from '../../data/site';

export function GET() {
  return new Response(JSON.stringify({
    name: siteMeta.name,
    book: siteMeta.bookTitle,
    version: siteMeta.version,
    language: ['zh-CN', 'en'],
    status: siteMeta.stage,
    updatedAt: siteMeta.updatedAt,
    authors: siteMeta.authors,
    maintainer: siteMeta.maintainer,
    contact: siteMeta.contact,
    bookPublication: siteMeta.bookPublication,
    primaryPlatform: siteMeta.primaryPlatform,
    packageFormats: siteMeta.packageFormats,
    linuxStatus: siteMeta.linuxStatus,
    githubOwnerUrl: siteMeta.githubOwnerUrl,
    suggestedRepository: siteMeta.suggestedRepository,
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

