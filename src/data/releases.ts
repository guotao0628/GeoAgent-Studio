export const releases = [
  { version: '官网 0.1.5', date: '2026-12-25', status: 'development', title: '中文界面文案校正与动态底图发布', titleEn: 'Chinese interface copy cleanup and dynamic geospatial backgrounds', notes: ['审核并修复中文导航、页面标签和资源说明中的英文残留。', '保留 GIS、AI、Windows、GitHub 等产品与技术名称。', '方案 B 的 3 张底图与 24 秒轮播保留；书稿与软件仍在开发中，当前没有正式安装包。'] },
] as const;

export const roadmap = [
  { label: '产品', title: '完善 GeoAgent Studio 产品宣传', titleEn: 'Refine the GeoAgent Studio product story', detail: '聚焦遥感、GIS、大模型、地理智能体和可审阅结果的产品价值与使用场景。' },
  { label: '书稿', title: '推进配套书稿编写', titleEn: 'Advance the companion manuscript', detail: '持续完善章节结构、教学定位、随书实践和出版计划。' },
  { label: '发行', title: '准备未来公开发行', titleEn: 'Prepare for a future public release', detail: '在软件完成内部开发与验收后，再公开安装包、使用说明和具体版本信息。' },
] as const;
