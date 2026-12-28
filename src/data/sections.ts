export const sections = {
  editions: ["版本对比", "了解产品", "优先开发免费教育版，随后拓展商业企业版。以下为产品规划，两版均尚未发布。"],
  software: ["产品概览", "了解产品", "面向遥感与 GIS 的地理智能工作台，服务教学、科研与专业分析。"],
  features: ["核心能力", "了解产品", "从浏览数据到复核实验，了解正在开发和验证的六项能力。"],
  architecture: ["产品蓝图", "了解产品", "选择图中节点，探索工作台、地理智能与应用场景之间的关系。"],
  screens: ["概念界面", "了解产品", "配图展示工作台的设计方向。软件仍在开发，实际界面以正式版本为准。"],
  applications: ["应用场景", "场景探索", "从植被变化到城市扩展，探索六类地理问题。以下为设想中的应用，配图均为示意。"],
  practice: ["教学与科研", "应用场景", "在地图上提出问题，在课堂和研究讨论中核验分析依据。"],
  workflow: ["智能分析流程", "探索", "以河岸变化为例，了解从地图选区、计划审阅到任务回放的六个步骤。以下为开发中的工作流程示意。"],
  security: ["可信地理智能", "探索", "了解 GeoAgent Studio 在数据使用、人工确认和结果复核方面的设计原则。"],
  docs: ["产品说明", "探索", "了解工作台设计、数据准备和结果解读。软件仍在开发中。"],
  faq: ["常见问题", "探索", "关于产品定位、数据使用、人工审阅与发行状态的解答。"],
  search: ["站内搜索", "探索", "查找产品能力、应用场景、公开进展和常见问题。"],
  updates: ["公开路线", "产品进展", "了解产品开发与验证进展，查阅官网更新记录。"],
  download: ["发行状态", "公开路线", "Windows x64 是计划首发平台。安装包、便携包和 CLI 暂未公开发行。"],
  about: ["关于 GeoAgent Studio", "关于", "让更多人借助地理数据、大模型与智能体理解身边的变化。"],
  book: ["配套书稿", "关于", "书稿正在编写，尚未出版。可查看作者与分篇目录。"],
  resources: ["资源动态", "关于", "查看配套书稿的公开信息，订阅产品与网站更新。"],
  downloads: ["发行状态", "公开路线", "Windows x64 是计划首发平台。安装包、便携包和 CLI 暂未公开发行。"],
} as const;

export type Section = keyof typeof sections;
export const sectionNames = Object.keys(sections) as Section[];

export const sectionsEn = {
  editions: ["Compare editions", "Product", "The free Education edition is planned first, followed by the commercial Enterprise edition. Neither has been released."],
  software: ["Product overview", "Product", "A geospatial AI workspace for remote sensing and GIS in education, research and professional analysis."],
  features: ["Core capabilities", "Product", "Explore six capabilities in development, from examining data to repeating an analysis."],
  architecture: ["Product blueprint", "Product", "Select a node to explore how the workspace, geographic analysis and applications fit together."],
  screens: ["Concept screens", "Product", "These design concepts illustrate the intended experience. The interface may change before release."],
  applications: ["Applications", "Use cases", "Explore six possible uses, from vegetation monitoring to urban growth. All images are illustrative."],
  practice: ["Education and research", "Applications", "Ask questions on a map and examine the evidence in class or in a research discussion."],
  workflow: ["Analysis workflow", "Explore", "Follow a riverbank study in six steps, from marking the study area to reviewing the plan and replaying the analysis. This workflow is in development."],
  security: ["Trust and data use", "Explore", "Learn about the design principles for data use, human approval and review of results."],
  docs: ["Product guide", "Explore", "Explore the planned workspace, data preparation and review of findings. The software is in development."],
  faq: ["Frequently asked questions", "Explore", "Answers about the product, data use, review and availability."],
  search: ["Search", "Explore", "Find capabilities, applications, development updates and frequently asked questions."],
  updates: ["Public roadmap", "Progress", "Follow product development and validation, and browse updates to the website."],
  download: ["Release status", "Roadmap", "Windows x64 is the first target. No installer, portable package or CLI is available yet."],
  about: ["About GeoAgent Studio", "About", "Explore how geospatial data, foundation models and AI agents can help people understand a changing world."],
  book: ["Companion book", "About", "The book is still in progress. Preview the authors and chapter outline."],
  resources: ["Resource updates", "About", "Find information about the companion book and subscribe to product and website updates."],
  downloads: ["Release status", "Roadmap", "Windows x64 is the first target. No installer, portable package or CLI is available yet."],
} as const satisfies Record<Section, readonly [string, string, string]>;
