import {siteMeta} from './site';
import byline from './book-byline.json';

export const bookRoutes = ['book','gis-agents','studio-guide'];
export function getVolumes(en:boolean) {
  const t=(zh:string, english:string)=> en?english:zh;
  const planned=t('出版规划中','Planned');
  const names=(people:typeof byline)=>people.map(a=>en?a.en.replaceAll(' ','\u00a0'):a.zh).join(en?', ':'、');
  const team=names([byline[2],byline[0],byline[1]]);
  return [
    {
      title:en?siteMeta.bookTitleEn:siteMeta.bookTitle, focus:t('理论基础','Foundations'),
      status:t('编写中','In progress'), credit:names(byline),
      summary:t('认识地理时空大模型，理解智能体如何解决地理问题。','Understand how geospatial foundation models and agents reason about place and time.'),
      detail:t('同一片农田在两期影像中颜色不同，能否据此判断作物长势？本书从地理问题出发，介绍大模型原理、多模态理解、时空认知和地理知识检索。读者将学习如何选择模型、组织数据、规划分析任务，并用独立观测核验模型的解释。','Can a change in the colour of a field tell us how a crop is growing? The book connects model fundamentals, multimodal interpretation, spatial and temporal reasoning and geographic knowledge retrieval. Readers learn to choose models, organize observations and check explanations against independent evidence.'),
      audience:t('地理学、遥感科学与技术、地理信息科学、测绘工程和环境科学等专业的本科生、研究生及科研人员。','Students and researchers in geography, remote sensing, GIS, surveying and environmental science.'),
      topics:t('大模型基础 · 时空认知 · 地理推理 · 科学研究','Foundation models · Space and time · Geographic reasoning · Research'),
      link:'book/#outline',action:t('查看全书目录','View outline'),
    },
    {
      title:t('GIS智能体开发设计与实践','GIS Agent Design, Development and Practice'),focus:t('开发设计','Development'),status:planned,credit:team,
      summary:t('用 AI 开发 GIS 智能体，解决复杂生产问题，让技术创造社会价值。','Use AI to build GIS agents that solve complex operational problems and benefit communities.'),
      detail:t('如何将流域巡查人员的业务需求转化为可交付的 GIS 智能体？本书拟以农业生产、自然资源管理、生态保护、水利和城市治理为背景，介绍 AI 如何参与软件工程全过程。读者将学习组织多智能体协作、调用专业工具、核验分析成果，并从系统可靠性、维护成本、生产效率和公共服务成效评估经济与社会价值。','How can a watershed inspection team turn field requirements into a working GIS agent? Planned examples span agriculture, natural resources, conservation, water management and cities. Readers will learn to coordinate agents, use specialist tools, verify results and assess reliability, maintenance costs, productivity and public benefit.'),
      audience:t('GIS 软件开发人员、人工智能工程师、系统架构师、行业技术人员及相关专业师生。','GIS developers, AI engineers, software architects, domain specialists, students and educators.'),
      topics:t('AI 原生软件工程 · GIS 开发 · 复杂生产场景 · 社会价值','AI-native software engineering · GIS development · Operations · Public value'),
      link:'agents/',action:t('了解地理智能体','Explore geographic agents'),
    },
    {
      title:t('GeoAgent Studio智能体实践教程','A Practical Guide to Agents in GeoAgent Studio'),focus:t('应用实践','Practice'),status:planned,credit:team,
      summary:t('从一个地理问题出发，完成一次可审阅、可追溯、可复现的智能分析。','Start with a geographic question and build an analysis you can review, trace and repeat.'),
      detail:t('比较两期河岸影像时，怎样区分真实变化与水位差异？本书拟以 GeoAgent Studio 为实践平台，带领读者整理空间数据、操作地图、配置和比较模型，逐步学习创建智能体、编排任务和组织协作。通过调整参数、复现实验和评价结果，读者将学习用地图与报告说明结论及其适用范围。','How do you distinguish a shifting shoreline from a change in water level? Planned GeoAgent Studio exercises cover spatial data, maps, model configuration, agent creation and collaborative workflows. Readers will vary parameters, reproduce experiments and use maps and reports to explain the limits of their conclusions.'),
      audience:t('高校师生、地理信息技术人员、科研人员及希望用智能体开展专业分析的用户。','Educators, students, geospatial professionals and researchers interested in agent-assisted analysis.'),
      topics:t('GeoAgent Studio · 智能体实践 · 实验教学 · 科研复现','GeoAgent Studio · Agent workflows · Teaching · Reproducibility'),
      link:'workflow/',action:t('体验河岸分析示例','Try the riverbank example'),
    }
  ].map((v,i)=>({...v,id:'0'+(i+1),path:bookRoutes[i]}));
}

export function getAnnouncements(en:boolean) {
  const categories=en?{books:'Books',product:'Product',teaching:'Teaching resources',other:'Other news'}:
    {books:'图书预告',product:'产品预告',teaching:'教学资源',other:'其他动态'};
  type Issue={id:string;date:string;category:keyof typeof categories;title:string;intro:string;series?:boolean};
  const issues:Issue[]=[{
    id:'series-01',date:'2026-12-29',category:'books',series:true,
    title:en?'Introducing the Geospatial Intelligence series':'地理智能系列图书出版规划',
    intro:en?'Two further books are planned on GIS agent development and practical experiments in GeoAgent Studio.':'继《地理时空大模型导论》之后，我们计划陆续推出 GIS 智能体开发与 GeoAgent Studio 实践两部新书。',
  }];
  return {categories,issues:issues.sort((a,b)=>b.date.localeCompare(a.date))};
}
