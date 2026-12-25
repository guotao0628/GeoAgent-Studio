# GeoAgent Studio 官网

GeoAgent Studio 产品与《地理时空大模型导论》配套书稿的中英文官方网站，集中提供产品宣传、应用场景、书稿介绍、未来资源、发行状态与许可声明。

**[访问正式官网](https://guotao0628.github.io/GeoAgent-Studio/)** · **[English](https://guotao0628.github.io/GeoAgent-Studio/en/)** · **[问题反馈](https://github.com/guotao0628/GeoAgent-Studio/issues)**

[![Build and deploy website](https://github.com/guotao0628/GeoAgent-Studio/actions/workflows/pages.yml/badge.svg)](https://github.com/guotao0628/GeoAgent-Studio/actions/workflows/pages.yml)

## 项目简介

本仓库用于建设和维护 GeoAgent Studio 公开官网，为读者、教师与地理空间技术学习者提供统一的信息入口。

官网围绕三条主线组织内容：

1. **GeoAgent Studio 产品**：宣传遥感、GIS、大模型、地理智能体和可审阅结果的产品价值与应用场景；
2. **配套书稿**：介绍《地理时空大模型导论》的内容定位、四个部分、21 章目录、作者与出版计划；
3. **公开路线**：发布概念界面、教学资源、发行状态、许可协议与经过批准的后续路线图。

> 本仓库只包含官网源码与批准公开的宣传内容，不包含 GeoAgent Studio 软件底层实现、内部开发资料、实验数据、完整书稿或内部审阅材料。

> 当前状态：书稿编写中，软件开发中，尚无正式安装包、便携包或 CLI 发布。

## 关于本书

《地理时空大模型导论》面向地理学、地理信息系统、遥感科学与技术等专业本科生，以问题和讨论为主线，从遥感影像、GIS 图层、地理时空数据与空间表示出发，介绍深度学习、Transformer、遥感基础模型、多模态学习、检索增强生成以及地理智能体的核心思想。

全书强调地图、数据、工具和证据的贯通，帮助读者理解大模型如何服务于地理分析，并通过配套实验建立可复现、可审阅的学习路径。

| 部分 | 主要内容 |
| --- | --- |
| 第一部分 | 地理时空数据、遥感影像、GIS 图层、数据工程、深度学习与 Transformer 基础 |
| 第二部分 | 大模型预训练与适配、遥感与地球系统基础模型、多模态学习、时空建模、RAG、评测与推理 |
| 第三部分 | GeoLLM、空间推理、确定性 GIS 工具调用、任务规划、记忆与证据链、多智能体协作 |
| 第四部分 | 教学实验、典型应用、可信地理智能与未来展望 |

- **作者**：王学恭、郭涛、白洁
- **出版单位**：中国农业科学技术出版社
- **计划出版**：2027 年 8 月

## 官网栏目

| 栏目 | 内容 |
| --- | --- |
| [本书](https://guotao0628.github.io/GeoAgent-Studio/book/) | 图书定位、内容结构、章节目录与出版信息 |
| [配套软件](https://guotao0628.github.io/GeoAgent-Studio/software/) | 产品定位、遥感与 GIS 能力、地理智能体和应用场景 |
| [产品蓝图](https://guotao0628.github.io/GeoAgent-Studio/architecture/) | 公开产品体验、地理智能能力与教学/行业场景 |
| [使用路径](https://guotao0628.github.io/GeoAgent-Studio/workflow/) | 从地理问题到地图、图表、报告和成果表达 |
| [教学资源](https://guotao0628.github.io/GeoAgent-Studio/resources/) | 章节导读、教学规划、参考资料与勘误 |
| [下载中心](https://guotao0628.github.io/GeoAgent-Studio/downloads/) | 软件版本、发布状态、安装说明与校验信息 |
| [版本记录](https://guotao0628.github.io/GeoAgent-Studio/updates/) | 官网版本、发布说明与后续路线图 |
| [版权与许可](https://guotao0628.github.io/GeoAgent-Studio/license/) | 网站源码、书稿内容、品牌和软件包的权利边界 |

## GeoAgent Studio 能力方向

官网所介绍的配套软件定位为面向遥感与 GIS 场景的地理智能工作台，围绕以下公开产品方向进行规划：

- **遥感与 GIS 融合**：围绕影像、图层和时空信息组织地图优先的产品体验；
- **地理智能体辅助分析**：帮助用户理解地理问题、整理分析思路并表达发现；
- **大模型探索**：探索多模态模型在地理理解、检索和报告生成中的应用；
- **结果审阅**：通过地图、图表和报告帮助用户复核结论与沟通成果；
- **教学与研究场景**：服务课程实践、随书实验、研究汇报和未来行业应用。

产品远景是让重要的地理问题都能借助数据、地图、模型和智能体得到更快速、更清晰、更值得审阅的分析支持。当前重点面向教学、科研和专业分析，行业组织属于后续应用方向。

未来首发目标平台为 **Windows x64**，计划提供安装包与便携包；Linux 版本列入后续路线图。当前没有可用下载包，具体发行状态以官网发行状态页为准。

## 技术栈

- **Astro**：静态页面生成、路由与站点构建；
- **Vue 3**：站内搜索、交互演示等局部交互组件；
- **TypeScript**：内容数据、页面逻辑与构建期接口；
- **Node.js 24 + pnpm 11**：开发、检查和构建环境；
- **GitHub Actions + GitHub Pages**：自动检查、构建与发布。

网站采用 **Static First** 模式，公开内容在构建期生成静态 HTML、CSS、JavaScript 与资源文件，不依赖在线数据库或服务器端模型调用。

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
│   ├── components/         # Astro 与 Vue 页面组件
│   ├── data/               # 图书、栏目、版本、资源与站点元数据
│   ├── pages/              # 中英文路由、RSS、站点地图与公开 JSON 接口
│   └── styles/             # 全局样式
├── .github/workflows/      # GitHub Pages 自动发布工作流
├── PUBLIC_CONTENT_POLICY.md # 公开内容、商业机密与版本规约
├── scripts/                # 发布前校验脚本
├── astro.config.mjs        # Astro 与部署路径配置
└── package.json            # 项目依赖与开发命令
```

## 自动发布

向 `main` 分支推送提交后，GitHub Actions 会自动执行依赖安装、Astro 检查、静态构建和 GitHub Pages 部署。

工作流使用以下发布参数：

```text
SITE_BASE=/GeoAgent-Studio/
SITE_ORIGIN=https://guotao0628.github.io
```

`dist/` 为构建产物，不需要提交到仓库。发布状态可在 [Actions](https://github.com/guotao0628/GeoAgent-Studio/actions/workflows/pages.yml) 中查看。

### 版本上传规约

当前官网版本为 **0.1.3**。每次向 `main` 上传代码，都必须在同一提交中递增 `package.json` 的 `version` 和 `src/data/site.ts` 的 `siteMeta.version`，并同步检查 `updatedAt` 与公开版本记录。`pnpm version:check` 会校验两处版本一致；GitHub Actions 还会校验新版本高于上一个提交，否则阻止发布。详细规则见 [PUBLIC_CONTENT_POLICY.md](PUBLIC_CONTENT_POLICY.md)。

## 公开边界与许可

- 官网源码采用 **Apache License 2.0**；
- 书稿、插图、品牌素材和软件包分别遵循其对应权利声明；
- 官网只公开产品宣传和书稿信息；底层架构、接口、数据结构、实现算法、未发布方案、测试记录和商业合作信息均作为商业机密，不在官网呈现；
- 公开页面不暴露 API 密钥、内部路径、未授权数据或私有开发记录；
- 许可同意记录仅保存在访问者当前浏览器本地，不上传服务器；
- 软件下载与使用说明以官网许可页面和具体发布包声明为准。

## 维护与联系

- **官网当前状态**：开发预览（Development Preview）
- **维护者**：郭涛
- **联系邮箱**：guotao3s@163.com
- **问题反馈**：[GitHub Issues](https://github.com/guotao0628/GeoAgent-Studio/issues)

---

GeoAgent Studio — 让遥感、GIS、大模型与地理智能体服务于可理解、可审阅的地理问题探索。
