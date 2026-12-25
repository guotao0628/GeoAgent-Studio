export const releases = [
  { version: 'Website 0.1.4', date: '2026-12-25', status: 'development', title: '方案 B 地理时空底图动态轮播', titleEn: 'Scheme B geospatial background rotation', notes: ['新增遥感地形、智能体连接网络和时空图层 3 张首页底图。', '英雄区以 24 秒循环、交叉淡入淡出方式切换，保持标题可读性。', '支持 prefers-reduced-motion 降级；书稿与软件仍在开发中，当前没有正式安装包。'] },
] as const;

export const roadmap = [
  { label: 'PRODUCT', title: '完善 GeoAgent Studio 产品宣传', titleEn: 'Refine the GeoAgent Studio product story', detail: '聚焦遥感、GIS、大模型、地理智能体和可审阅结果的产品价值与使用场景。' },
  { label: 'BOOK', title: '推进配套书稿编写', titleEn: 'Advance the companion manuscript', detail: '持续完善章节结构、教学定位、随书实践和出版计划。' },
  { label: 'RELEASE', title: '准备未来公开发行', titleEn: 'Prepare for a future public release', detail: '在软件完成内部开发与验收后，再公开安装包、使用说明和具体版本信息。' },
] as const;
