export const releases = [
  { version: 'Website 0.1.3', date: '2026-12-25', status: 'development', title: '专业地理智能产品官网视觉升级', titleEn: 'Professional geospatial product-site visual upgrade', notes: ['重构首页为产品定位、产品价值、应用场景、公开路线和配套书稿的清晰层级。', '采用深海军蓝、地理青绿、遥感天蓝和暖黄状态色，减少开发者控制台式装饰。', '书稿与软件均在开发中，当前没有正式安装包、便携包或 CLI 发布。'] },
] as const;

export const roadmap = [
  { label: 'PRODUCT', title: '完善 GeoAgent Studio 产品宣传', titleEn: 'Refine the GeoAgent Studio product story', detail: '聚焦遥感、GIS、大模型、地理智能体和可审阅结果的产品价值与使用场景。' },
  { label: 'BOOK', title: '推进配套书稿编写', titleEn: 'Advance the companion manuscript', detail: '持续完善章节结构、教学定位、随书实践和出版计划。' },
  { label: 'RELEASE', title: '准备未来公开发行', titleEn: 'Prepare for a future public release', detail: '在软件完成内部开发与验收后，再公开安装包、使用说明和具体版本信息。' },
] as const;
