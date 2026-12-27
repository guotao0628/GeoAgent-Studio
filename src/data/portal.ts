// Both languages use the same product sections and public status labels.
export function productCopy(en: boolean) {
  const t = (zh: string, english: string) => en ? english : zh;
  const capabilities = [
    ['grid', t('地理空间工作台', 'Geospatial workspace'), t('在同一幅地图上组织项目、影像、矢量图层和分析任务。', 'Organize projects, imagery, vector layers and tasks around a map.')],
    ['satellite', t('遥感影像分析', 'Remote sensing'), t('查看影像信息，探索植被指数（NDVI）和多期变化。', 'Inspect imagery and explore vegetation indices (NDVI) and change over time.')],
    ['layers', t('GIS 空间分析', 'GIS analysis'), t('结合地块边界和坐标范围，查询特定区域的地理要素。', 'Examine features within an area using boundaries and spatial queries.')],
    ['question', t('地理智能体', 'Geographic agents'), t('用自然语言说明研究目标，审阅智能体建议的分析步骤。', 'Describe your goal in plain language and review the steps an agent proposes.')],
    ['spark', t('大模型辅助分析', 'Model assistance'), t('借助大模型梳理地理信息，对照影像核实解读内容。', 'Use foundation models to organize observations and check interpretations against the imagery.')],
    ['review', t('实验复现与结果审阅', 'Review and replication'), t('对照数据来源、分析条件与结果，复算并检查差异。', 'Compare sources, conditions and results. Repeat the analysis to investigate differences.')],
  ] as const;
  const strengths = [
    [t('地图优先', 'Map first'), t('把问题放回具体的位置、范围与时间。', 'Keep location, extent and time in view.')],
    [t('智能辅助', 'AI assistance'), t('让大模型和智能体帮助整理分析思路。', 'Let models and agents suggest an approach.')],
    [t('人机协同', 'Human oversight'), t('由使用者修改计划并确认关键步骤。', 'Revise the plan and approve key steps yourself.')],
    [t('结果可信', 'Traceable findings'), t('让每个判断都能追溯到数据与计算依据。', 'Trace each finding back to data and calculations.')],
  ] as const;
  const workflow = [
    ['question', t('提出地理问题', 'Ask a question'), t('描述想了解的现象，明确研究区域和时间段。', 'Describe the phenomenon, study area and time period.')],
    ['layers', t('选择地理数据', 'Select data'), t('选择已获授权的影像和图层，确认日期、覆盖范围与数据质量。', 'Check dates, coverage, quality and permission to use the imagery and layers.')],
    ['spark', t('智能辅助分析', 'Plan with AI'), t('参考智能体建议，比较不同的分析思路。', 'Explore the approach suggested by the agent and consider alternatives.')],
    ['review', t('人工审阅确认', 'Review the plan'), t('检查数据选择和关键条件，按需调整，确认后再执行。', 'Inspect data choices and conditions, make adjustments and approve the plan before execution.')],
    ['grid', t('查看地图与结果', 'Inspect results'), t('在地图上找到变化位置，区分观测数据、计算结果与模型解读。', 'Locate changes on the map and distinguish observations and calculations from model interpretations.')],
    ['time', t('复核与分享成果', 'Verify and share'), t('保留分析依据，尝试复现结果。分享前核对使用权限。', 'Preserve the evidence and repeat the analysis. Check permissions before sharing.')],
  ] as const;
  const scenarios = [
    ['sensing', t('遥感影像分析', 'Satellite imagery'), t('辨认河口湿地的变化', 'Read changes in an estuary'), t('比较多期影像，观察潮滩和植被分布。', 'Compare imagery across dates to examine tidal flats and vegetation.'), t('拍摄时的潮位是否影响了水陆边界？', 'Could differences in tide level explain the shoreline shift?')],
    ['industry', t('农业与生态监测', 'Agriculture and ecology'), t('观察农田与作物长势', 'Monitor crops across fields'), t('结合地块边界与植被指数，圈出值得实地核查的区域。', 'Use field boundaries and vegetation indices to identify areas for field checks.'), t('变化是否与作物类型或生长阶段有关？', 'Could the crop type or growth stage explain the difference?')],
    ['urban', t('城市发展研究', 'Urban development'), t('追踪城市边缘的扩展', 'Trace the changing urban edge'), t('叠加道路与多期建成区，观察城市扩展方向。', 'Compare built-up areas with roads to explore where a city is growing.'), t('相同范围内，哪些道路沿线的变化最明显？', 'Which transport corridors show the most change within the same area?')],
    ['resources', t('自然资源调查', 'Natural resources'), t('核对林地与草地边界', 'Examine forest boundaries'), t('对照调查边界与地表影像，复核林草差异。', 'Overlay survey boundaries on imagery to locate discrepancies along forest edges.'), t('边界偏差来自真实变化，还是数据采集时间不同？', 'How might survey dates affect the apparent boundary?')],
    ['research', t('水环境与地表变化', 'Water and land change'), t('追踪河道的时空变化', 'Trace a river over time'), t('对比不同时期的河岸与沙洲，辨认河道迁移。', 'Compare riverbanks and sandbars across several dates to locate shifting channels.'), t('水位和季节差异会怎样影响对比结果？', 'How do water levels and seasonality affect the comparison?')],
    ['teaching', t('地理空间教学与科研', 'Education and research'), t('读懂山脊与河谷', 'Read ridges and valleys'), t('结合影像和等高线，讨论地形与水系的关系。', 'Compare terrain with contours to study slopes, watersheds and drainage.'), t('哪些地形线索可以帮助判断水流方向？', 'Which terrain features help explain the direction of flow?')],
  ] as const;
  const trust = [
    [t('来源可追溯', 'Trace data sources'), t('查明数据来源、采集时间和适用范围。', 'Identify the source, acquisition date and coverage of the data.')],
    [t('过程可审阅', 'Inspect the process'), t('检查分析计划和关键条件，保留人工确认环节。', 'Review the plan and key conditions before approving the work.')],
    [t('结果可核验', 'Verify results'), t('分开查看计算结果与模型建议，结合专业知识作出判断。', 'Distinguish measured results from model suggestions and use professional judgment.')],
    [t('实验可复现', 'Repeat the analysis'), t('保留实验条件与分析记录，方便重做和比较。', 'Keep a record of the conditions and steps so findings can be compared.')],
  ] as const;
  const faq = [
    [t('GeoAgent Studio 面向哪些人？', 'Who is GeoAgent Studio for?'), t('优先面向教师、学生、研究人员和地理空间分析人员。行业应用仍在规划中。', 'The initial audience is teachers, students, researchers and geospatial analysts. Industry applications are planned.')],
    [t('现在可以下载吗？', 'Can I download it today?'), t('软件仍在开发，当前展示概念界面。Windows x64 是计划首发平台，安装包、便携包和 CLI 暂未发行。Linux 支持仍在规划中。', 'The software is in development. Windows x64 is the first target. No installer, portable package or CLI has been released. Linux support is planned.')],
    [t('能否离线使用？', 'Will offline use be possible?'), t('产品设计优先考虑本地数据和离线工作。具体支持范围以正式版本为准。', 'The design prioritizes local data and offline work. The exact scope will be confirmed at release.')],
    [t('模型可以代替人工审阅吗？', 'Can a model approve the results for me?'), t('智能体可以提出分析建议。数据选取、重要条件与最终结论需要使用者核验。', 'An agent can suggest steps. Users need to check the data, assumptions and final conclusions.')],
    [t('如何复核分析？', 'How can I check an analysis?'), t('从原始数据和时间范围开始，核对关键设置，再对照地图与计算结果。复算时也要留意输入数据是否发生变化。', 'Check source data, dates and settings against the map and calculations. When repeating the analysis, check if the inputs have changed.')],
    [t('如何关注公开进展？', 'How can I follow progress?'), t('查看公开路线或订阅官网更新。软件发行和图书出版将分别公告。', 'Visit the roadmap or subscribe to website updates. Software and book announcements will be made separately.')],
  ] as const;
  return { capabilities, strengths, workflow, scenarios, trust, faq };
}
