# GeoAgentBuddy 官网

GeoAgentBuddy 是面向遥感与 GIS 的地理智能工作台，正在开发中。工作台融合地理空间数据、大模型与地理智能体，强调人工审阅和实验复现。

[中文官网](https://guotao0628.github.io/GeoAgent-Studio/) · [English](https://guotao0628.github.io/GeoAgent-Studio/en/) · [问题反馈](https://github.com/guotao0628/GeoAgent-Studio/issues)

| 产品 | 定位 |
| --- | --- |
| GeoAgentBuddy Education | 教育版 |
| GeoAgentBuddy Enterprise | 企业版 |
| GeoAgentBuddy CLI | 命令行工具 |
| GeoAgentBuddy SDK | 二次开发工具包 |
| GeoAgentBuddy Server | 服务端 |
| GeoAgentBuddy Cloud | 云服务 |

软件尚未正式发布。SDK 和 Cloud 处于规划阶段。

## 了解产品

- [版本对比](https://guotao0628.github.io/GeoAgent-Studio/editions/)介绍免费教育版和商业企业版的规划。两版均尚未发布。
- [地理智能体](https://guotao0628.github.io/GeoAgent-Studio/agents/)、[大模型与 GeoAI](https://guotao0628.github.io/GeoAgent-Studio/geoai/)和[实验复现](https://guotao0628.github.io/GeoAgent-Studio/reproduction/)展示规划中的分析与核验方式。
- [核心能力](https://guotao0628.github.io/GeoAgent-Studio/features/)介绍工作台、遥感、GIS、地理智能体、大模型与结果审阅。
- [应用场景](https://guotao0628.github.io/GeoAgent-Studio/applications/)展示六类拟议用途，使用独立绘制的示意图。
- [分析流程](https://guotao0628.github.io/GeoAgent-Studio/workflow/)展示从提出问题到核验结论的过程。
- [公开路线](https://guotao0628.github.io/GeoAgent-Studio/updates/)区分产品进展与官网版本。
- [发行状态](https://guotao0628.github.io/GeoAgent-Studio/download/)记录目标平台和公开发行情况。当前没有正式安装包、便携包或命令行工具可供下载。

## 配套书稿

[系列图书](https://guotao0628.github.io/GeoAgent-Studio/books/)提供三册介绍、读者指南和高清封面。

[规划预告](https://guotao0628.github.io/GeoAgent-Studio/announcements/)展示地理智能系列三册设计稿和出版规划。

《地理时空大模型导论》正在编写，尚未出版。可在[配套书稿页](https://guotao0628.github.io/GeoAgent-Studio/book/)查看简介、署名与分篇目录。

## 本地开发

环境要求：Node.js 24 或更高版本，pnpm 11。

```bash
# 安装依赖
pnpm install --frozen-lockfile

# 启动开发服务器
pnpm dev

# 执行 Astro 与 TypeScript 检查
pnpm check

# 构建静态网站
pnpm build

# 核对构建产物中的中英文页面、站内链接、站点地图和订阅源
node scripts/check-site.mjs

# 检查版本规约
pnpm version:check

# 本地预览构建结果
pnpm preview
```

构建输出位于 `dist/`。项目支持以下公开构建变量：

| 变量 | 用途 | 示例 |
| --- | --- | --- |
| `SITE_BASE` | 网站部署子路径 | `/GeoAgent-Studio/` |
| `SITE_ORIGIN` | 正式站点来源，不包含路径 | `https://guotao0628.github.io` |

## 项目结构

```text
.
├── public/                 # 品牌素材、图片与其他静态资源
├── src/
│   ├── components/         # Astro 页面组件
│   ├── data/               # 公开栏目、版本与站点元数据
│   ├── pages/              # 中英文路由、RSS、站点地图与公开 JSON 接口
│   └── styles/             # 全局样式
├── .github/workflows/      # GitHub Pages 自动发布工作流
├── PUBLIC_CONTENT_POLICY.md # 公开内容、商业机密与版本规约
├── scripts/                # 发布前校验脚本
├── astro.config.mjs        # Astro 与部署路径配置
└── package.json            # 项目依赖与开发命令
```

## 自动发布

向 `main` 分支推送提交后，GitHub Actions 会自动执行依赖安装、Astro 检查、静态构建、公开内容校验和 GitHub Pages 部署。

工作流使用以下发布参数：

```text
SITE_BASE=/GeoAgent-Studio/
SITE_ORIGIN=https://guotao0628.github.io
```

`dist/` 为构建产物，不需要提交到仓库。发布状态可在 [Actions](https://github.com/guotao0628/GeoAgent-Studio/actions/workflows/pages.yml) 中查看。

### 版本上传规约

当前官网版本为 **0.11.0**。每次向 `main` 上传代码，都必须在同一提交中递增 `package.json` 的 `version` 和 `src/data/site.ts` 的 `siteMeta.version`，并同步检查 `updatedAt` 与公开版本记录。`pnpm version:check` 会校验两处版本一致。GitHub Actions 还会校验新版本高于上一个提交，否则阻止发布。详细规则见 [PUBLIC_CONTENT_POLICY.md](PUBLIC_CONTENT_POLICY.md)。

## 目录校对

在本地运行 `pwsh -File scripts/check-outline.ps1 -Document <目录文件路径>` 核对中文篇名与章名。文档保留在仓库外。校对结果仅列出差异位置，英文标题另行审阅。

## 公开边界与许可

仅官网自有源代码采用 [Apache License 2.0](LICENSE)。GeoAgentBuddy 软件自有代码闭源，教育版仅限非商业教学、学习与科研，企业版须商业授权。见[两版许可协议](https://guotao0628.github.io/GeoAgent-Studio/license/)。协议文本、品牌、书稿、插图及第三方内容独立管理。仓库只存放获准公开的网站材料。请遵守[公开内容规约](PUBLIC_CONTENT_POLICY.md)。

联系邮箱为 [guotao3s@163.com](mailto:guotao3s@163.com)。

## 产品生态与回归检查

中英文生态页位于 `ecosystem/` 和 `en/ecosystem/`。产品用途与检索别名由 `src/data/ecosystem.ts` 维护，外站地址来自 `siteMeta.eonLociUrl`。EonLociDB 独立于 GeoAgentBuddy 产品系列。案例仅展示两个产品的分工，发布连接能力前须另行核实。后续可由 EonLociDB 官网在相关产品区回链至本页，双方独立维护版本、许可与发行状态。

以 Pages 路径构建后，在可解析 Playwright 的环境执行 `node scripts/test-ecosystem.mjs`。可用 PLAYWRIGHT_MODULE 指定模块路径，BROWSER_CHANNEL 指定浏览器通道。默认测试本地 dist，LIVE_SITE=1 时检查线上站点及外部新标签页。GitHub Actions 每周和手动运行线上检查，保存中英文八档视口截图供视觉比较，独立于发布流程。
