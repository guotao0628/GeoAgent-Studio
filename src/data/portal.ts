export const portalFeatures = [
  ['遥感与 GIS 数据', 'Raster/vector layers, CRS checks, temporal comparison and map-first review.'],
  ['确定性工具调用', 'A visible tool registry for projection, clipping, statistics, change detection and export.'],
  ['地理智能体工作流', 'Plan, approve, run, inspect and replay each experiment with a bounded context.'],
  ['大模型可选接入', 'Remote model providers are optional; offline teaching templates remain usable without an API key.'],
  ['桌面端与 CLI', 'One command protocol connects visual review, batch execution and reproducible experiments.'],
  ['证据链与审阅', 'Keep inputs, parameters, tool calls, outputs, provenance and human decisions together.'],
] as const;

export const portalFaq = [
  ['官网现在是否已经实现桌面端和 CLI？', '没有。本仓库当前只维护官网内容、产品说明、文档、版本路线和后续下载入口。'],
  ['软件是否必须连接远程大模型？', '不必须。离线教学模板和确定性 GIS 工具是基础能力，远程大模型属于显式可选接入。'],
  ['首发支持哪些平台？', '首发目标是 Windows x64 安装包和便携包；Linux 版本安排在 Windows 教学基线稳定后发布。'],
  ['官网会提供什么教学资源？', '计划提供章节导读、实验任务、样例数据说明、复现实验命令、参考论文和勘误记录。'],
] as const;

export const portalSearchItems = [
  ['book', '地理时空大模型导论', '教材', '内容简介、四个部分、21章目录、作者和出版计划。', '/book/'],
  ['product', 'GeoAgent Studio 功能', '产品', '桌面端、CLI、遥感 GIS 工具、智能体工作流和证据链。', '/features/'],
  ['architecture', '共享命令协议与系统架构', '产品', '桌面端负责可视化，CLI负责批量运行，两者共享命令协议。', '/architecture/'],
  ['workflow', '地理时空实验工作流', '实践', '从数据准备、任务规划、工具执行到结果审阅与复现。', '/workflow/'],
  ['resources', '遥感、GIS 与大模型资源', '资源', '章节导读、实验数据、随书代码、参考论文和勘误。', '/resources/'],
  ['license', '软件许可与版权边界', '安全', 'Apache License 2.0、免费教学使用、无担保和内容版权说明。', '/license/'],
] as const;
