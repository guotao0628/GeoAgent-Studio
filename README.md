# GeoAgent Studio 官网

《地理时空大模型导论》与 GeoAgent Studio 的中英文研发预告官网，集中提供图书介绍、章节目录、软件设计、研发路线、未来资源、发行状态与许可声明。

**[访问正式官网](https://guotao0628.github.io/GeoAgent-Studio/)** · **[English](https://guotao0628.github.io/GeoAgent-Studio/en/)** · **[问题反馈](https://github.com/guotao0628/GeoAgent-Studio/issues)**

[![Build and deploy website](https://github.com/guotao0628/GeoAgent-Studio/actions/workflows/pages.yml/badge.svg)](https://github.com/guotao0628/GeoAgent-Studio/actions/workflows/pages.yml)

## 项目简介

本仓库用于建设和维护 GeoAgent Studio 公开官网，为读者、教师与地理空间技术学习者提供统一的信息入口。

官网围绕三条主线组织内容：

1. **本书**：介绍《地理时空大模型导论》的内容定位、四个部分、21 章目录、作者与出版计划；
2. **配套软件**：说明 GeoAgent Core、桌面端、CLI、geoagentd、geoagent-worker、GeoAgent Web、遥感与 GIS 工具、地理智能体工作流及证据链设计；
3. **持续迭代**：发布版本记录、教学资源、下载状态、许可协议与后续路线图。

> 本仓库只包含官网源码与公开内容，不包含 GeoAgent Studio 桌面端或 CLI 的实现代码。软件安装包、实验数据、完整书稿及内部审阅材料不随静态官网自动发布。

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
| [配套软件](https://guotao0628.github.io/GeoAgent-Studio/software/) | 桌面端、CLI、遥感与 GIS 能力、教学模式和平台规划 |
| [功能与架构](https://guotao0628.github.io/GeoAgent-Studio/features/) | 地理智能体工作流、共享命令协议、证据链与人工审阅 |
| [实践工作流](https://guotao0628.github.io/GeoAgent-Studio/workflow/) | 数据准备、任务规划、工具执行、结果审阅与实验复现 |
| [教学资源](https://guotao0628.github.io/GeoAgent-Studio/resources/) | 章节导读、实验数据、随书代码、参考资料与勘误 |
| [下载中心](https://guotao0628.github.io/GeoAgent-Studio/downloads/) | 软件版本、发布状态、安装说明与校验信息 |
| [版本记录](https://guotao0628.github.io/GeoAgent-Studio/updates/) | 官网版本、发布说明与后续路线图 |
| [版权与许可](https://guotao0628.github.io/GeoAgent-Studio/license/) | 网站源码、书稿内容、品牌和软件包的权利边界 |

## GeoAgent Studio 能力方向

官网所介绍的配套软件围绕 GeoAgent Core v0.1.0 和以下能力进行规划：

- **一套 Core，分层交付**：底层核心先冻结领域对象、命令协议、任务状态机和证据格式，再依次建设教育版与企业版；
- **遥感与 GIS 数据**：栅格与矢量图层、坐标参考系检查、时序对比和地图审阅；
- **确定性工具调用**：投影、裁剪、统计、变化检测与结果导出；
- **地理智能体工作流**：任务规划、人工确认、执行检查与实验回放；
- **可选大模型接入**：远程模型为显式可选项，离线教学模板不依赖 API Key；
- **桌面端与 CLI**：通过共享命令协议连接可视化审阅、批量执行与可复现实验；
- **企业版服务面**：通过 geoagentd、geoagent-worker 和 GeoAgent Web 扩展协作、权限、审计、长任务和私有化部署；
- **证据链与审阅**：关联输入、参数、工具调用、输出、来源和人工决策。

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

## 公开边界与许可

- 官网源码采用 **Apache License 2.0**；
- 书稿、插图、品牌素材和软件包分别遵循其对应权利声明；
- 公开页面不暴露 API 密钥、内部路径、未授权数据或私有开发记录；
- 许可同意记录仅保存在访问者当前浏览器本地，不上传服务器；
- 软件下载与使用说明以官网许可页面和具体发布包声明为准。

## 维护与联系

- **官网当前状态**：开发预览（Development Preview）
- **维护者**：郭涛
- **联系邮箱**：guotao3s@163.com
- **问题反馈**：[GitHub Issues](https://github.com/guotao0628/GeoAgent-Studio/issues)

---

GeoAgent Studio — 让地理时空数据、确定性工具与大模型在可审阅、可复现的工作流中协同。
