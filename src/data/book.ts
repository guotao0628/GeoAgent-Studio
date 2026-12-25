export type BookPart = {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  chapters: string[];
  chaptersEn: string[];
  chapterDescriptions: string[];
  chapterDescriptionsEn: string[];
};

export const bookIntroduction = '本书面向地理学、地理信息系统、遥感科学与技术等专业本科生，以问题和讨论为主线，从遥感影像、GIS图层、地理时空数据与空间表示出发，介绍深度学习、Transformer、遥感基础模型、多模态学习、检索增强生成以及地理智能体的核心思想。全书强调地图、数据、工具和证据的贯通，帮助读者理解大模型如何服务于地理分析，并通过配套实验建立可复现、可审阅的学习路径。';

export const bookParts: BookPart[] = [
  {
    id: 'part-1', title: '第一部分', titleEn: 'Part I', description: '从地理数据、遥感影像和 GIS 图层出发，建立理解地理时空大模型所需的基础。', descriptionEn: 'Build the foundations for geospatial spatiotemporal models from geospatial data, remote sensing imagery and GIS layers.', chapters: ['地理时空数据与空间认知', '遥感影像与 GIS 图层', '地理时空表示与数据工程', '深度学习与 Transformer 基础'], chaptersEn: ['Geospatial data and spatial cognition', 'Remote sensing imagery and GIS layers', 'Geospatial representation and data engineering', 'Deep learning and Transformer foundations'], chapterDescriptions: ['认识位置、尺度、时间、关系与空间认知任务。', '理解栅格、矢量、多光谱影像和坐标参考系。', '讨论时空切片、数据组织、质量控制与特征表示。', '回顾神经网络、注意力机制和 Transformer。'], chapterDescriptionsEn: ['Location, scale, time, relations and spatial cognition tasks.', 'Raster, vector, multispectral imagery and coordinate reference systems.', 'Spatiotemporal slicing, data organization, quality control and representations.', 'Neural networks, attention mechanisms and Transformers.'],
  },
  {
    id: 'part-2', title: '第二部分', titleEn: 'Part II', description: '重点介绍最新大模型技术，以及遥感和地球系统领域的基础模型进展。', descriptionEn: 'Introduce current foundation-model technology, including progress in remote sensing and Earth-system models.', chapters: ['大模型基础与预训练', '指令调优与上下文学习', '遥感基础模型', '地球系统与时空基础模型', '视觉语言与多模态学习', '位置编码与时空建模', '检索增强生成', '高效适配、评测与推理'], chaptersEn: ['Foundation models and pretraining', 'Instruction tuning and in-context learning', 'Remote sensing foundation models', 'Earth-system and spatiotemporal foundation models', 'Vision-language and multimodal learning', 'Positional encoding and spatiotemporal modeling', 'Retrieval-augmented generation', 'Efficient adaptation, evaluation and inference'], chapterDescriptions: ['理解参数化知识、预训练目标和规模效应。', '讨论提示、指令、上下文示例与任务适配。', '介绍遥感预训练、跨传感器表示和影像理解。', '认识面向地球系统的时空预测与基础模型。', '连接影像、文本、地理对象和多模态任务。', '讨论空间位置、时间顺序与长序列建模。', '介绍知识检索、引用证据和地理问答。', '讨论 LoRA、量化、评测、部署与推理效率。'], chapterDescriptionsEn: ['Parametric knowledge, pretraining objectives and scaling effects.', 'Prompts, instructions, examples and task adaptation.', 'Remote sensing pretraining, cross-sensor representations and image understanding.', 'Spatiotemporal prediction and foundation models for the Earth system.', 'Images, text, geographic objects and multimodal tasks.', 'Spatial position, temporal order and long-sequence modeling.', 'Knowledge retrieval, cited evidence and geospatial question answering.', 'LoRA, quantization, evaluation, deployment and inference efficiency.'],
  },
  {
    id: 'part-3', title: '第三部分', titleEn: 'Part III', description: '以 GeoLLM 和地理智能体为重点，讨论规划、工具调用、记忆、证据和协作。', descriptionEn: 'Focus on GeoLLM and geographic agents: planning, tool use, memory, evidence and collaboration.', chapters: ['GeoLLM 与空间推理', '确定性 GIS 工具调用', '任务规划与工作流编排', '记忆、上下文与证据链', '遥感分析智能体', '多智能体协作', '评审、安全与可复现运行'], chaptersEn: ['GeoLLM and spatial reasoning', 'Deterministic GIS tool use', 'Task planning and workflow orchestration', 'Memory, context and evidence chains', 'Remote sensing analysis agents', 'Multi-agent collaboration', 'Review, safety and reproducible runs'], chapterDescriptions: ['理解语言模型如何处理空间关系和地理约束。', '让模型调用可验证的缓冲、叠加、统计和栅格工具。', '把自然语言问题拆解为可执行的分析步骤。', '保存上下文、来源、参数和中间结果。', '围绕变化检测、分类和解译组织智能体任务。', '讨论角色分工、协作协议和冲突处理。', '建立人工审阅、风险边界、日志和复现实验。'], chapterDescriptionsEn: ['How language models handle spatial relations and geospatial constraints.', 'Verifiable buffer, overlay, statistics and raster tools.', 'Break natural-language questions into executable analysis steps.', 'Context, sources, parameters and intermediate results.', 'Agent tasks for change detection, classification and interpretation.', 'Roles, collaboration protocols and conflict handling.', 'Human review, risk boundaries, logs and reproducible experiments.'],
  },
  {
    id: 'part-4', title: '第四部分', titleEn: 'Part IV', description: '弱化泛化应用，聚焦教学实验、可信地理智能和未来发展方向。', descriptionEn: 'Emphasize teaching experiments, trustworthy geospatial intelligence and future directions over generic applications.', chapters: ['教学实验与典型应用', '可信地理智能与未来展望'], chaptersEn: ['Teaching experiments and representative applications', 'Trustworthy geospatial intelligence and future outlook'], chapterDescriptions: ['组织农业、城市、生态和灾害响应教学案例。', '讨论可靠性、责任边界、开放生态和未来趋势。'], chapterDescriptionsEn: ['Teaching cases in agriculture, cities, ecology and disaster response.', 'Reliability, responsibility boundaries, open ecosystems and future trends.'],
  },
];

export const chapterCount = bookParts.reduce((total, part) => total + part.chapters.length, 0);
