import { siteMeta, siteRoot } from './site';
export const aliases = ['EonLociDB','EonLoci','时空数据库','时空智能体数据库','智能体数据库','时空数据管理','Spatiotemporal Database','Database for agents'];
export function products(en:boolean) {
  return [
    {name:'GeoAgentBuddy',logo:'geoagent-mark',url:new URL(en?'en/software/':'software/',siteRoot).href,
      category:en?'Geospatial AI workbench':'地理智能体工作台',
      description:en?'Design a map-based experiment, review the analysis steps and reproduce the results.':'从地图上提出问题，设计遥感与 GIS 实验，审阅分析步骤并复现结果。'},
    {name:'EonLociDB',logo:'eonlocidb',url:siteMeta.eonLociUrl,
      category:en?'Spatiotemporal database for agents':'时空智能体数据库',
      description:en?'Find observations by place, time and meaning. Trace each record back to its source.':'按位置、时间和语义查找观测记录，追溯数据来源，为分析提供依据。'}
  ];
}
