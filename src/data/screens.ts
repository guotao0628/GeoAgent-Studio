export const conceptScreens = [
  {
    image: 'geoagent-studio-concept.png',
    label: 'BASE WORKBENCH',
    title: '遥感 GIS 工作台',
    detail: '地图、图层、时间轴和智能体计划位于同一工作区，作为产品总览界面。',
  },
  {
    image: 'geoagent-agent-orchestration.png',
    label: 'AGENT ORCHESTRATION',
    title: '智能体编排',
    detail: '展示读取图层、选择工具、运行分析、人工确认和结果审阅的完整任务链路。',
  },
  {
    image: 'geoagent-llm-result-generation.png',
    label: 'LLM RESULT',
    title: '大模型结果生成',
    detail: '将模型解释、证据、工具调用和生成结果图层放在同一审阅面板中。',
  },
  {
    image: 'geoagent-change-detection.png',
    label: 'CHANGE DETECTION',
    title: '多时相变化检测',
    detail: '对比不同时间的遥感影像，显示变化掩膜、统计指标、时间滑块和证据来源。',
  },
  {
    image: 'geoagent-reproducibility-evidence.png',
    label: 'EVIDENCE & REPLAY',
    title: '实验复现与证据包',
    detail: '同时查看实验运行记录、共享 CLI 命令、输入参数、输出结果和来源证明。',
  },
] as const;
