import {siteMeta} from './site';
import byline from './book-byline.json';

export const bookRoutes = ['book','gis-agents','studio-guide'];
export function engineeringStages(en:boolean) {
  return en ? [
    ['Requirements analysis','Inspection brief and acceptance criteria'],
    ['Architecture design','Agent roles and GIS tool interfaces'],
    ['Coding','GIS tools and agent services'],
    ['Software testing','Test cases for missed and false alerts'],
    ['Quality assessment','Accuracy, reliability and traceability report'],
    ['Deployment and operations','Monitoring, incident response and improvements'],
  ] : [
    ['需求分析','流域巡查任务书与验收标准'],
    ['架构设计','智能体分工与 GIS 工具接口设计'],
    ['代码编写','GIS 工具与智能体服务'],
    ['软件测试','覆盖误报、漏报的场景测试用例'],
    ['质量评估','准确率、可靠性与可追溯性评估报告'],
    ['部署运维','运行监控、异常处置与改进记录'],
  ];
}
export function getVolumes(en:boolean) {
  const t=(zh:string, english:string)=> en?english:zh;
  const planned=t('出版规划中','Planned');
  const names=(people:typeof byline)=>people.map(a=>en?a.en.replaceAll(' ','\u00a0'):a.zh).join(en?', ':'、');
  const team=names([byline[2],byline[0],byline[1]]);
  return [
    {
      title:en?siteMeta.bookTitleEn:siteMeta.bookTitle, focus:t('理论基础','Foundations'),
      status:t('编写中','In progress'), credit:names(byline),
      summary:t('从地理空间认知到时空智能推理，理解地理时空大模型的原理、方法与应用。','Understand how geospatial foundation models and agents reason about place and time.'),
      detail:t('同一片农田在两期影像中颜色不同，能否据此判断作物长势？本书从地理问题出发，介绍大模型原理、多模态理解、时空认知和地理知识检索。读者将学习如何选择模型、组织数据、规划分析任务，并用独立观测核验模型的解释。','Can a change in the colour of a field tell us how a crop is growing? The book connects model fundamentals, multimodal interpretation, spatial and temporal reasoning and geographic knowledge retrieval. Readers learn to choose models, organize observations and check explanations against independent evidence.'),
      audience:t('地理学、遥感科学与技术、地理信息科学、测绘工程和环境科学等专业的本科生、研究生及科研人员。','Students and researchers in geography, remote sensing, GIS, surveying and environmental science.'),
      topics:t('大模型基础 · 时空认知 · 地理推理 · 科学研究','Foundation models · Space and time · Geographic reasoning · Research'),
      guide:t('高校师生、科研人员','Students, educators and researchers'),
      question:t('如何理解模型对时空变化的判断？','How do models interpret change over time?'),
      steps:t('比较两期农田影像|提出长势假设|核对独立观测|说明结论的适用范围','Compare field images|Form a growth hypothesis|Check field observations|Explain the limits of the result').split('|'),
      link:'education/',action:t('了解教育版实验规划','Explore education plans'),
    },
    {
      title:t('时空智能体开发设计与实践','Spatiotemporal Agent Design, Development and Practice'),focus:t('工程开发','Development'),status:planned,credit:team,
      summary:t('借助 AI 贯穿软件工程全过程，构建面向复杂生产场景的时空智能体，解决实际业务难题，创造社会价值。','Use AI to build spatiotemporal agents that solve complex operational problems and benefit communities.'),
      detail:t('如何将流域巡查人员的业务需求转化为可交付的时空智能体？本书拟以农业生产、自然资源管理、生态保护、水利和城市治理为背景，介绍 AI 如何参与软件工程全过程。读者将学习组织多智能体协作、调用专业工具、核验分析成果，并从系统可靠性、维护成本、生产效率和公共服务成效评估经济与社会价值。','How can a watershed inspection team turn field requirements into a working spatiotemporal agent? Planned examples span agriculture, natural resources, conservation, water management and cities. Readers will learn to coordinate agents, use specialist tools, verify results and assess reliability, maintenance costs, productivity and public benefit.'),
      audience:t('GIS 软件开发人员、人工智能工程师、系统架构师、行业技术人员及相关专业师生。','GIS developers, AI engineers, software architects, domain specialists, students and educators.'),
      topics:t('AI 原生软件工程 · GIS 开发 · 复杂生产场景 · 社会价值','AI-native software engineering · GIS development · Operations · Public value'),
      guide:t('GIS 开发者、软件工程师','GIS developers and software engineers'),
      question:t('如何把巡查需求转化为可靠的时空智能体？','How do you build a reliable spatiotemporal agent for inspections?'),
      steps:[],
      link:'agents/',action:t('了解地理智能体','Explore geographic agents'),
    },
    {
      title:t('GeoAgent Studio智能体实践教程','A Practical Guide to Agents in GeoAgent Studio'),focus:t('应用实践','Practice'),status:planned,credit:team,
      summary:t('用 GeoAgentBuddy 分析河岸变化，制作专题图，写出有证据支持的报告。','Map riverbank changes in GeoAgentBuddy and document the evidence in a report.'),
      detail:t('比较两期河岸影像时，怎样区分真实变化与水位差异？本书拟以 GeoAgentBuddy 为实践平台，带领读者整理空间数据、操作地图、配置和比较模型，逐步学习创建智能体、编排任务和组织协作。通过调整参数、复现实验和评价结果，读者将学习用地图与报告说明结论及其适用范围。','How do you distinguish a shifting shoreline from a change in water level? Planned GeoAgentBuddy exercises cover spatial data, maps, model configuration, agent creation and collaborative workflows. Readers will vary parameters, reproduce experiments and use maps and reports to explain the limits of their conclusions.'),
      audience:t('高校师生、地理信息技术人员、科研人员及希望用智能体开展专业分析的用户。','Educators, students, geospatial professionals and researchers interested in agent-assisted analysis.'),
      topics:t('GeoAgentBuddy · 智能体实践 · 实验教学 · 科研复现','GeoAgentBuddy · Agent workflows · Teaching · Reproducibility'),
      guide:t('GIS 应用人员、行业用户','GIS practitioners and industry teams'),
      question:t('如何用智能体完成分析并交付地图和报告？','How can an agent help produce maps and reports?'),
      steps:t('多期遥感影像|识别疑似变化|核验水位与现场资料|制作变化专题图|撰写证据报告','Images from multiple dates|Flag possible changes|Check water levels and field records|Map confirmed changes|Report the evidence').split('|'),
      link:'workflow/',action:t('通用演示 · 缓冲区与耕地占比','General demo · Buffers and farmland share'),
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
    intro:en?'Two further books are planned on spatiotemporal agent development and practical experiments in GeoAgentBuddy.':'继《地理时空大模型导论》之后，我们计划陆续推出《时空智能体开发设计与实践》《GeoAgent Studio智能体实践教程》。',
  }];
  return {categories,issues:issues.sort((a,b)=>b.date.localeCompare(a.date))};
}
