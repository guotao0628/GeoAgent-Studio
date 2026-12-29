// Both languages use the same product sections and public status labels.
export function productCopy(en: boolean) {
  const t = (zh: string, english: string) => en ? english : zh;
  const capabilities = [
    ['grid', t('地图与图层管理', 'Maps and layers'), t('在地图上叠加影像和矢量图层，查询要素，圈定研究区。', 'Overlay imagery and vector layers, inspect features and mark the study area.')],
    ['satellite', t('遥感影像分析', 'Remote sensing'), t('核对波段、分辨率和有效像元，对比多期植被指数（NDVI），识别变化区域。', 'Check bands, resolution and valid pixels. Compare vegetation indices (NDVI) across dates to locate changes.')],
    ['layers', t('GIS 空间分析', 'GIS analysis'), t('检查投影与距离单位，建立河流缓冲区，叠加地块并按区域统计面积。', 'Check projections and distance units, buffer rivers, overlay parcels and summarize areas by zone.')],
    ['question', t('地理智能体', 'Geographic agents'), t('带着选定的图层、区域和时段提问，审阅智能体建议的步骤。', 'Ask a question about selected layers, an area and a time period. Review the steps the agent suggests.')],
    ['spark', t('大模型辅助分析', 'Model assistance'), t('查看所选模型的可用状态，结合地图和观测资料核验模型解读。', 'Check the availability of the selected model and compare its interpretation with maps and observations.')],
    ['review', t('任务回放与结果复核', 'Replay and review'), t('回放一次分析，按步骤查看依据，返回来源图层核对结果。', 'Replay an analysis, examine the evidence at each step and return to the source layers to verify the findings.')],
  ] as const;
  const strengths = [
    [t('地图优先', 'Map first'), t('把问题放回具体的位置、范围与时间。', 'Keep location, extent and time in view.')],
    [t('智能辅助', 'AI assistance'), t('让大模型和智能体帮助整理分析思路。', 'Let models and agents suggest an approach.')],
    [t('人机协同', 'Human oversight'), t('由使用者修改计划并确认关键步骤。', 'Revise the plan and approve key steps yourself.')],
    [t('结果可信', 'Traceable findings'), t('让每个判断都能追溯到数据与计算依据。', 'Trace each finding back to data and calculations.')],
  ] as const;
  const workflow = [
    ['question', t('提出地理问题', 'Ask a question'), t('例如，过去两年，这段河岸的哪些位置发生了变化？在地图上圈出要比较的河段。', 'Where has this riverbank changed over the last two years? Mark the stretch of river to compare on the map.')],
    ['layers', t('核对图层与时段', 'Check layers and dates'), t('选择有权使用的影像，核对日期和覆盖范围。向智能体提问前，预览本次引用的图层、选区和时段。', 'Choose imagery you have permission to use. Check its dates and coverage, then preview the layers, area and dates included with your question.')],
    ['spark', t('预览分析计划', 'Preview the plan'), t('查看智能体建议的步骤，判断影像是否可比，补充水位或季节等限制条件。', 'Inspect the steps suggested by the agent. Consider whether the images are comparable and account for water levels or seasonal effects.')],
    ['review', t('审阅并确认', 'Review and approve'), t('对照前后两版计划，检查调整了哪些数据和步骤。确认无误后再批准执行。', 'Compare revisions to see which inputs and steps changed. Approve the plan when the changes look right.')],
    ['grid', t('分步执行分析', 'Run step by step'), t('逐步检查分析结果，判断变化位置与影像中的岸线是否吻合。', 'Inspect intermediate results and compare the locations of detected changes with the shoreline in the imagery.')],
    ['time', t('回放与复核', 'Replay and verify'), t('回放任务，从有疑问的步骤返回来源图层，核对原始观测并标记仍需验证的判断。', 'Replay the run and return from a step in question to its source layer. Check the observations and flag findings that still need verification.')],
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
    [t('GeoAgentBuddy 面向哪些人？', 'Who is GeoAgentBuddy for?'), t('优先面向教师、学生、研究人员和地理空间分析人员。行业应用仍在规划中。', 'The initial audience is teachers, students, researchers and geospatial analysts. Industry applications are planned.')],
    [t('免费教育版有哪些费用？', 'What will Education cost?'), t('教育版仅对符合协议的非商业教学、学习和科研免费，不设试用期限、水印或导出次数限制。选用第三方模型、数据或云计算服务时，提供方可能另行收费。', 'Education is free only for eligible non-commercial study, teaching and research, with no trial period, watermarks or export quotas. Third-party providers may charge for models, data or cloud computing.')],
    [t('学校需要企业版吗？', 'Will schools need Enterprise?'), t('个人实验、课堂演示和报告导出属于教育版规划。需要统一管理班级、集中评阅作业或跨团队审批成果时，可关注商业企业版。企业版须商业授权，定价待公布。', 'Education is intended for individual experiments, classroom demonstrations and report exports. Enterprise will add class management, centralized grading and team approvals. A paid commercial license is required. Pricing is pending.')],
    [t('现在可以下载吗？', 'Can I download it today?'), t('软件仍在开发，当前展示概念界面。Windows x64 是计划首发平台，安装包、便携包和 CLI 暂未发行。Linux 支持仍在规划中。', 'The software is in development. Windows x64 is the first target. No installer, portable package or CLI has been released. Linux support is planned.')],
    [t('能否离线使用？', 'Will offline use be possible?'), t('教育版计划支持单机离线实验，无需注册账号或配置独立显卡。用户可自行选择是否连接远程模型。企业版也计划支持离线使用。', 'Education is designed for offline experiments without an account or dedicated GPU. Connecting to a remote model will be optional. Enterprise is also planned to support offline use.')],
    [t('模型可以代替人工审阅吗？', 'Can a model approve the results for me?'), t('智能体可以提出分析建议。数据选取、重要条件与最终结论需要使用者核验。', 'An agent can suggest steps. Users need to check the data, assumptions and final conclusions.')],
    [t('任务回放和实验复现有什么区别？', 'How does replay differ from repeating an experiment?'), t('回放用来查看一次分析中发生了什么，定位当时使用的数据和步骤。复现需要重新运行分析，比较输入条件和结果。两项能力都还在验证中。', 'Replay shows which data and steps were used in a past run. Repeating an experiment means running it again and comparing the inputs and findings. Both features are being tested.')],
    [t('如何关注公开进展？', 'How can I follow progress?'), t('查看公开路线或订阅官网更新。软件发行和图书出版将分别公告。', 'Visit the roadmap or subscribe to website updates. Software and book announcements will be made separately.')],
  ] as const;
  return { capabilities, strengths, workflow, scenarios, trust, faq };
}
