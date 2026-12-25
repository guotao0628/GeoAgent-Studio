export const releases = [
  { version: '0.1.0', date: '2026-12-23', status: 'preview', title: 'GeoAgent Core 与官网基线', titleEn: 'GeoAgent Core and website baseline', notes: ['冻结 Project、Dataset、Experiment、Plan、Run、Result、Evidence 等核心对象及任务状态边界。', '明确桌面端、CLI、geoagentd、geoagent-worker 与 GeoAgent Web 的分层产品形态。', 'Windows x64 安装包与便携包进入发布准备，Linux 版本列入后续路线图。'] },
];

export const roadmap = [
  { label: 'CORE', title: '完成 GeoAgent Core v0.1.0', titleEn: 'Complete GeoAgent Core v0.1.0', detail: '稳定领域对象、任务状态机、JSONL 命令边界、实验包和证据链。' },
  { label: 'EDU', title: '交付教育版闭环', titleEn: 'Deliver the Education Edition loop', detail: '实现 Windows 桌面端、CLI、离线模板、教材实验和可复现报告。' },
  { label: 'ENT', title: '扩展企业版治理能力', titleEn: 'Extend enterprise governance', detail: '增加 geoagentd、Worker、Web 控制台、协作权限、审计和私有化部署。' },
];
