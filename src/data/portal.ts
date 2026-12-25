export const portalFeatures = [
  ['地理智能工作台', 'A geospatial intelligence workspace for remote sensing and GIS.'],
  ['从地理问题出发', 'Turn geospatial questions into an understandable product experience.'],
  ['遥感与 GIS 融合', 'Connect imagery, layers and spatiotemporal information in a map-first experience.'],
  ['大模型与地理智能体', 'Explore models and geographic agents for questions, analysis and communication.'],
  ['可理解、可审阅的成果', 'Present maps, charts and reports so users can inspect findings and context.'],
  ['教学与科研连接', 'Connect textbook learning, classroom practice and geospatial research.'],
  ['行业应用方向', 'Prepare public product directions for teams and organizations without exposing internal plans.'],
] as const;

export const productGoals = [
  ['POSITION', '地理智能工作台', '以遥感、GIS、大模型和地理智能体为产品基础，服务真实的地理问题。'],
  ['GOAL', '降低使用门槛', '让教师、学生、研究人员和专业分析人员更容易使用地理空间 AI。'],
  ['PRINCIPLE', '保留专业判断', 'AI 用于辅助理解、分析和表达，关键结论仍由用户审阅与确认。'],
] as const;

export const productValues = [
  ['降低门槛', '让地理专业人员更自然地使用大模型和地理智能体。'],
  ['保留语境', '围绕地图、空间范围、时间变化和地理资料展开，而不是通用聊天。'],
  ['提升效率', '减少资料整理、问题拆解和成果表达中的重复工作。'],
  ['方便审阅', '通过地图、图表和报告帮助用户检查和沟通分析发现。'],
  ['连接学习与实践', '把书稿知识、教学实验和未来产品体验连接起来。'],
] as const;

export const applicationScenarios = [
  ['TEACHING', '教学与学习', '服务地理、GIS 和遥感课程，支持随书实践、课堂演示和概念学习。'],
  ['RESEARCH', '科研与专业分析', '面向遥感研究、GIS 分析、资料整理、研究假设探索和成果表达。'],
  ['INDUSTRY', '行业应用', '面向自然资源、农业生态、城市规划和灾害响应等未来场景进行产品规划。'],
] as const;

export const productSurfaces = [
  ['WORKBENCH', 'GeoAgent 工作台', '面向遥感与 GIS 研究的统一工作入口，提供地图、图层、搜索和结果审阅体验。'],
  ['GEOSPATIAL', '遥感与 GIS', '围绕影像、矢量图层和时空信息组织地理分析场景。'],
  ['AGENT', '地理智能体', '帮助用户理解地理问题、组织分析思路并表达研究发现。'],
  ['INSIGHT', '地图与报告', '以地图、图表和报告呈现结果，方便复核、交流和教学。'],
  ['SCENARIO', '教学与行业', '从随书实验和课堂实践延伸到研究团队与行业应用场景。'],
] as const;

export const runtimeModes = [
  ['课堂演示', '围绕遥感影像、GIS 图层和书稿章节组织可视化教学与概念演示。'],
  ['个人研究', '帮助研究者从地理问题出发整理资料、分析思路和成果表达。'],
  ['团队协作', '面向团队研究和行业应用规划共享成果、沟通发现和持续迭代的产品体验。'],
] as const;

export const priorityTracks = [
  ['P0', '明确产品定位', '聚焦遥感、GIS、大模型与地理智能体的结合方式和用户价值。'],
  ['P1', '完善教学场景', '围绕《地理时空大模型导论》补充章节导读、概念界面和实验规划。'],
  ['P2', '拓展行业场景', '在产品成熟后逐步公开团队研究、行业应用和未来发行信息。'],
] as const;

export const portalFaq = [
  ['GeoAgent Studio 的产品定位是什么？', 'GeoAgent Studio 是面向遥感与 GIS 场景的地理智能工作台，融合地理数据、大模型与地理智能体，帮助用户从地理问题出发形成可理解、可审阅的分析成果。'],
  ['产品主要服务哪些人？', '当前重点面向教师、学生、研究人员和地理空间专业分析人员；行业组织属于后续应用方向。'],
  ['软件现在是否已经可以下载和使用？', '还没有。GeoAgent Studio 仍在开发中，当前官网只提供产品宣传、概念方案、书稿介绍和未来发行说明。'],
  ['官网会公开软件底层实现吗？', '不会。官网只展示产品价值、应用场景和经过批准的公开信息；底层架构、接口、内部协议和实现细节属于商业机密。'],
  ['GeoAgent Studio 面向哪些方向？', '面向遥感、GIS、地理时空大模型和地理智能体相关的教学、研究与行业应用场景。'],
  ['大模型是否是软件的唯一重点？', '不是。产品同时重视地理数据表达、地图与结果审阅、研究沟通和智能体辅助分析。'],
  ['首发支持哪些平台？', '首发目标是 Windows x64 安装包和便携包；Linux 版本安排在后续路线中。'],
  ['官网会提供什么教学资源？', '计划提供章节导读、实验任务、样例数据说明、参考论文和勘误记录，具体公开节奏以官网更新为准。'],
] as const;

export const portalSearchItems = [
  ['book', '地理时空大模型导论', '教材', '内容简介、四个部分、21章目录、作者和出版计划。', '/book/'],
  ['product', 'GeoAgent Studio 产品定位', '产品', '地理智能工作台、产品目标、价值和应用场景。', '/software/'],
  ['architecture', 'GeoAgent Studio 产品蓝图', '产品', '工作台、遥感与 GIS、智能体、结果审阅和应用场景。', '/architecture/'],
  ['workflow', '地理问题分析路径', '实践', '从地理问题、数据理解到结果审阅与成果表达的公开产品体验。', '/workflow/'],
  ['resources', '遥感、GIS 与大模型资源', '资源', '章节导读、实验规划、参考论文和勘误。', '/resources/'],
  ['license', '软件许可与版权边界', '安全', 'Apache License 2.0、产品内容版权和商业机密公开边界。', '/license/'],
] as const;
