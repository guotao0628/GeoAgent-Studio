import { siteMeta } from './site';

export function getAnnouncements(en: boolean) {
  const t = (zh:string, english:string) => en ? english : zh;
  const categories = {
    books: t('图书预告','Books'), product: t('产品预告','Product'),
    teaching: t('教学资源','Teaching resources'), other: t('其他动态','Other news'),
  };
  type Volume = { id:string; title:string; focus:string; status:string; summary:string; detail:string; link:string; action:string };
  type Issue = { id:string; date:string; category:keyof typeof categories; title:string; intro:string; volumes?:Volume[] };
  const planned = t('出版规划中','Planned');
  const issues:Issue[] = [{
    id:'series-01', date:'2026-12-29', category:'books',
    title:t('地理智能系列图书出版规划','Introducing the Geospatial Intelligence series'),
    intro:t('从理解地理时空大模型，到开发 GIS 智能体，再到用 GeoAgent Studio 开展实验。继《地理时空大模型导论》之后，我们计划陆续推出两部新书。','Two books are planned to follow the introductory volume. The series connects geospatial theory with building GIS agents and running experiments in GeoAgent Studio.'),
    volumes:[
      {
        id:'01', title:en ? siteMeta.bookTitleEn : siteMeta.bookTitle,
        focus:t('理论基础','Foundations'),status:t('编写中','In progress'),
        summary:t('从卫星看向地表，模型如何辨认不同地点、不同时间发生的变化？','How can models recognize changes across locations and over time in satellite observations?'),
        detail:t('从地图和多期影像出发，理解模型如何利用空间与时间信息，学习用观测资料核验智能体给出的解释。','Use maps and imagery from different dates to understand how models use location and time, and check agent interpretations against observations.'),
        link:'book/',action:t('查看书稿与目录','Book and outline'),
      },
      {
        id:'02',title:t('GIS智能体开发设计与实践','GIS Agent Development, Design and Practice'),
        focus:t('开发设计','Development'),status:planned,
        summary:t('借助 AI 开发 GIS 智能体，解决复杂生产问题，让技术创造社会价值。','Build GIS agents with AI to solve complex operational problems and deliver public benefits.'),
        detail:t('以流域治理为例，如何把一线人员的巡查需求变成可执行、可核验的分析任务？本书拟介绍如何借助 AI 完成需求分析、架构设计、代码编写、软件测试、质量评估与部署运维。结合自然资源、农业生产和城市治理等场景，探讨如何评价空间计算的准确性、系统的可靠性，以及对生产效率和公共服务的实际贡献。','How can field inspection needs in a watershed become verifiable analysis tasks? This book will explore AI-assisted requirements analysis, architecture, coding, testing, quality assessment, deployment and operations. Examples from resource management, agriculture and urban planning will examine spatial accuracy, reliability, productivity and benefits to public services.'),
        link:'agents/',action:t('了解地理智能体','Explore geographic agents'),
      },
      {
        id:'03',title:t('GeoAgent Studio智能体实践教程','A Practical Guide to Agents in GeoAgent Studio'),
        focus:t('应用实践','Practice'),status:planned,
        summary:t('从一个地理问题开始，在 GeoAgent Studio 中完成一次可复现的智能分析。','Start with a geographic question and work through a reproducible analysis in GeoAgent Studio.'),
        detail:t('比较两期影像时，怎样区分真实变化和季节差异？本书拟通过遥感与 GIS 实验，带领读者组织数据、配置并比较模型、创建智能体和编排分析流程。读者将练习审阅中间结果、调整参数、复现实验，并用地图与报告说明结论的依据。','How can you distinguish actual change from seasonal variation? Planned remote sensing and GIS exercises cover organizing data, comparing models, creating agents and planning workflows. Readers will review intermediate results, vary parameters, repeat runs and explain findings through maps and reports.'),
        link:'workflow/',action:t('体验河岸分析示例','Try the riverbank example'),
      },
    ],
  }];
  return {categories, issues:issues.sort((a,b)=>b.date.localeCompare(a.date))};
}
