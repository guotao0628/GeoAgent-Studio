export const products = [
  {name:'GeoAgentBuddy Education', role:'教育版', roleEn:'Education', status:'development', zh:'面向课堂教学与个人研究，在本机设计和验证地理智能体。', en:'Design and test geographic agents locally for teaching and research.'},
  {name:'GeoAgentBuddy Enterprise', role:'企业版', roleEn:'Enterprise', status:'development', zh:'面向高校和行业团队，协作完成地理分析、复核与成果管理。', en:'Coordinate analysis, review and delivery across teams.'},
  {name:'GeoAgentBuddy CLI', role:'命令行工具', roleEn:'Command-line tool', status:'development', zh:'通过命令行批量执行任务，复现实验流程。', en:'Run batch tasks and repeat experiments from the command line.'},
  {name:'GeoAgentBuddy SDK', role:'二次开发工具包', roleEn:'Software development kit', status:'planned', zh:'规划供开发者将地理智能能力集成到自己的应用中。', en:'Planned tools for adding geospatial AI to other applications.'},
  {name:'GeoAgentBuddy Server', role:'服务端', roleEn:'Server', status:'development', zh:'为企业版提供项目协作和集中任务管理服务。', en:'Support team projects and manage jobs for the enterprise edition.'},
  {name:'GeoAgentBuddy Cloud', role:'云服务', roleEn:'Cloud service', status:'planned', zh:'规划通过云端提供地理智能服务，开放时间待定。', en:'Planned hosted geospatial AI services. Availability is pending.'},
] as const;

export const siteMeta = {
  name: 'GeoAgentBuddy',
  siteUrl: 'https://guotao0628.github.io',
  eonLociUrl: 'https://guotao0628.github.io/EonLociDB-website/',
  bookTitle: '地理时空大模型导论',
  bookTitleEn: 'Introduction to Geospatial Foundation Models',
  version: '0.11.0',
  updatedAt: '2026-12-29',
  contact: 'guotao3s@163.com',
  copyright: 'Copyright © 2026 Wang Xuegong, Guo Tao and Bai Jie. All rights reserved.',
  copyrightZh: '© 2026 王学恭、郭涛、白洁。保留所有权利。',
  copyrightEn: 'Copyright © 2026 Wang Xuegong, Guo Tao and Bai Jie. All rights reserved.',
  websiteLicense: 'Apache License 2.0',
  softwareLicense: 'Proprietary',
  termsZh: '本软件为专有软件，教育版面向符合许可条件的个人及教育科研机构免费提供，仅限非商业性教学、学习与科研用途。软件自有源代码不对外公开。商业使用须另行取得授权。',
  termsEn: 'This is proprietary software. The educational edition is available free of charge for authorized non-commercial educational and academic research purposes. Commercial use requires a separate license.',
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
