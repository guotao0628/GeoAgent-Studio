export const releases = [
  { version: 'Core 0.1.0', date: '2026-12-23', status: 'development', title: '研发基线与官网预览', titleEn: 'Development baseline and website preview', notes: ['设计 Project、Dataset、Experiment、Plan、Run、Result、Evidence 等核心对象及任务状态边界。', '明确桌面端、CLI、geoagentd、geoagent-worker 与 GeoAgent Web 的未来分层产品形态。', '书稿与软件均在开发中，当前没有正式安装包、便携包或 CLI 发布。'] },
];

export const roadmap = [
  { label: 'CORE', title: '完成 GeoAgent Core v0.1.0', titleEn: 'Complete GeoAgent Core v0.1.0', detail: '稳定领域对象、任务状态机、JSONL 命令边界、实验包和证据链。' },
  { label: 'EDU', title: '交付教育版闭环', titleEn: 'Deliver the Education Edition loop', detail: '实现 Windows 桌面端、CLI、离线模板、教材实验和可复现报告。' },
  { label: 'ENT', title: '扩展企业版治理能力', titleEn: 'Extend enterprise governance', detail: '增加 geoagentd、Worker、Web 控制台、协作权限、审计和私有化部署。' },
];
