export const siteMeta = {
  name: 'GeoAgent Studio',
  siteUrl: 'https://guotao0628.github.io',
  bookTitle: '地理时空大模型导论',
  bookTitleEn: 'Introduction to Geospatial Spatiotemporal Foundation Models',
  version: '0.6.0',
  updatedAt: '2026-12-28',
  contact: 'guotao3s@163.com',
  copyright: '© 2026 GeoAgent Studio. All rights reserved.',
  copyrightZh: '© 2026 GeoAgent Studio。保留所有权利。',
  copyrightEn: '© 2026 GeoAgent Studio. All rights reserved.',
  license: 'Apache License 2.0',
  plannedEditions: ['Education', 'Enterprise'],
  stage: 'development',
  bookStatus: 'writing',
  softwareStatus: 'in-development',
  releaseStatus: 'not-released',
  primaryPlatform: 'Windows x64',
  packageFormats: ['installer', 'portable'],
  linuxStatus: 'planned',
  githubOwnerUrl: 'https://github.com/guotao0628',
  githubRepoUrl: 'https://github.com/guotao0628/GeoAgent-Studio',
  githubIssuesUrl: 'https://github.com/guotao0628/GeoAgent-Studio/issues',
  suggestedRepository: 'GeoAgent-Studio',
};

// Use the same absolute base for HTML metadata, RSS and crawler endpoints.
export const siteRoot = new URL(import.meta.env.BASE_URL, import.meta.env.SITE || siteMeta.siteUrl);

