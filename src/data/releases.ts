export const releases = [
  { version: 'Website 0.1.2', date: '2026-12-25', status: 'development', title: '产品定位、目标与应用场景', titleEn: 'Product positioning, goals and application scenarios', notes: ['将 GeoAgent Studio 统一定位为面向遥感与 GIS 的地理智能工作台。', '公开产品目标、远景、价值和教学/科研/行业应用场景。', '书稿与软件均在开发中，当前没有正式安装包、便携包或 CLI 发布。'] },
] as const;

export const roadmap = [
  { label: 'PRODUCT', title: '完善 GeoAgent Studio 产品宣传', titleEn: 'Refine the GeoAgent Studio product story', detail: '聚焦遥感、GIS、大模型、地理智能体和可审阅结果的产品价值与使用场景。' },
  { label: 'BOOK', title: '推进配套书稿编写', titleEn: 'Advance the companion manuscript', detail: '持续完善章节结构、教学定位、随书实践和出版计划。' },
  { label: 'RELEASE', title: '准备未来公开发行', titleEn: 'Prepare for a future public release', detail: '在软件完成内部开发与验收后，再公开安装包、使用说明和具体版本信息。' },
] as const;
