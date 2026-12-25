export const portalFeatures = [
  ['遥感与 GIS 数据规划', 'Raster/vector layers, CRS checks, temporal comparison and map-first review are part of the design target.'],
  ['确定性工具规划', 'Projection, clipping, statistics, change detection and export are planned as inspectable tools.'],
  ['地理智能体工作流设计', 'Clarify the task, draft a plan, request approval, run, inspect and replay.'],
  ['大模型可选接入设计', 'Remote models are an optional design boundary; no live provider is promised before implementation.'],
  ['桌面端与 CLI 规划', 'One command protocol is designed to connect visual review, batch execution and reproducible experiments.'],
  ['证据链与审阅设计', 'Inputs, parameters, tool calls, outputs, provenance and human decisions will remain linked.'],
  ['教育版与企业版路线', 'The same Core and experiment format are planned to scale from local teaching to team and private deployment.'],
] as const;

export const productSurfaces = [
  ['CORE', 'GeoAgent Core', '共享领域对象、命令协议、任务状态机、运行时和证据格式。'],
  ['DESKTOP', 'GeoAgent Desktop', 'Windows 工作台，负责地图、图层、智能体计划、审批、执行和结果审阅。'],
  ['CLI', 'geoagent CLI', '批量运行、实验复现、命令导出和自动化作业，与桌面端共用协议。'],
  ['SERVICE', 'geoagentd + worker', '企业版后端与执行器，负责协作治理、长任务、遥感推理和 GPU 作业。'],
  ['WEB', 'GeoAgent Web', '企业版组织、项目、任务、审计、资源和结果审阅控制台。'],
] as const;

export const runtimeModes = [
  ['离线教学模式', '不需要网络，使用预设数据、确定性工具和教学模板，适合课堂演示。'],
  ['本地分析模式', '可选使用本地模型，处理本地数据，保持项目、实验和证据在本机。'],
  ['远程增强模式', '使用用户主动配置的远程模型完成任务理解、RAG、报告和智能体实验。'],
] as const;

export const priorityTracks = [
  ['P0', 'Core 与首版闭环', '项目、数据、地图、确定性 GIS、计划审批、CLI 复现和证据记录。'],
  ['P1', '教学核心能力', '多时相影像、遥感指数、变化检测、地理 RAG、模型路由和实验对比。'],
  ['P2', '后续增强能力', '多智能体、3D/点云、实时传感器、在线更新、分布式调度和模型评测。'],
] as const;

export const coreObjects = ['Project', 'Dataset', 'AOI', 'Experiment', 'Agent', 'Plan', 'Step', 'Run', 'Result', 'Evidence', 'Tool', 'Model', 'Worker'] as const;

export const portalFaq = [
  ['软件现在是否已经可以下载和使用？', '还没有。GeoAgent Studio 仍在开发中，当前官网只提供产品设计、研发路线和未来发行说明。'],
  ['官网现在是否已经实现桌面端和 CLI？', '没有。本仓库当前只维护官网内容、产品说明、文档、版本路线和后续下载入口。'],
  ['软件是否必须连接远程大模型？', '不必须。离线教学模板和确定性 GIS 工具是基础能力，远程大模型属于显式可选接入。'],
  ['教育版与企业版是两套软件吗？', '不是。两者共享 GeoAgent Core、项目格式、实验格式和命令协议；企业版增加服务端、协作、权限、审计和 Worker 能力。'],
  ['GeoAgent Core v0.1.0 的核心闭环是什么？', '创建项目、导入数据、提出任务、生成结构化计划、人工审批、调用确定性工具、生成结果、保存证据，并导出 CLI 命令或实验包后复现。'],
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
