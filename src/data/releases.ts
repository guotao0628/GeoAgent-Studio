export const releases = [
  {
    version: '0.3.1', date: '2026-12-27', status: 'development',
    title: '更新配套书稿署名',
    titleEn: 'Companion book credits',
    notes: ['中英文配套书稿详情页新增作者署名。书稿仍在编写中。'],
    notesEn: ['Both language editions of the companion book page now list the authors. The manuscript is still in progress.'],
  },
  {
    version: '0.3.0', date: '2026-12-27', status: 'development',
    title: '产品能力、应用场景与可信地理智能',
    titleEn: 'Capabilities, applications and trust',
    notes: ['新增六类应用场景和智能分析流程，更新产品进展。配套书稿保留简短预告。'],
    notesEn: ['Explore six applications, the analysis workflow and development status. A brief companion book preview is available.'],
  },
  {
    version: '0.2.1', date: '2026-12-27', status: 'development',
    title: '公开路线时间轴与全站导航更新',
    titleEn: 'Roadmap timeline and site navigation',
    notes: ['首页随滚动标出当前栏目。公开路线集中展示产品进展，页脚增加常用入口和订阅链接。'],
    notesEn: ['The homepage now highlights the section in view. The roadmap tracks product milestones, and the footer includes quick links and an RSS feed.'],
  },
  {
    version: '0.2.0', date: '2026-12-27', status: 'development',
    title: '新版产品首页与概念界面浏览',
    titleEn: 'Updated product homepage and fullscreen concept gallery',
    notesEn: ['Updated the homepage, maps, illustrations, blueprint and companion book section. Concept screens now open in a fullscreen gallery.'],
    notes: ['精简首页入口，更新地理底图、场景插图、产品蓝图和配套书稿展示。', '支持放大、切换和全屏查看概念图。软件仍在开发中。'],
  },
  {
    version: '0.1.6', date: '2026-12-27', status: 'development',
    title: '修复双语站内搜索、栏目切换和移动端菜单',
    titleEn: 'Search, language switching and mobile navigation fixes',
    notesEn: ['Expanded the English pages. Aligned release notices and subscription links across both languages.'],
    notes: ['补齐英文栏目，统一发行状态和订阅链接。', 'GeoAgent Studio 仍在开发中，暂无正式安装包。'],
  },
  {
    version: '0.1.5', date: '2026-12-25', status: 'development',
    title: '中文界面文案校正与动态底图发布',
    titleEn: 'Chinese interface copy cleanup and dynamic geospatial backgrounds',
    notes: ['修正了中文导航、页面标签和资源说明中的英文残留。首页新增三张地理底图，每 24 秒轮播一遍。'],
    notesEn: ['Corrected untranslated text on Chinese pages and added three geospatial backgrounds that rotate over a 24-second cycle.'],
  },
] as const;
