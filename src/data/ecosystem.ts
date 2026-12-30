import family from './family.json';
import {siteRoot} from './site';

const aliases = {
  portal:['GeoAgentNEXT','产品入口','品牌官网','Product portal'],
  db:['EonLociDB','EonLoci','时空数据库','时空智能体数据库','智能体数据库','时空数据管理','Spatiotemporal Database','Database for agents'],
  map:['EonLociMap','地图库','地图引擎','二三维一体化前端底层库','Mapping library','Web map'],
};
export function destination(id:keyof typeof family,en:boolean){
  const lang=en?'en':'zh';
  const site=family[id];
  return {name:site.name,logo:site.logo,url:site[lang],category:site.category[lang],status:site.status?.[lang],external:id!=='buddy'};
}
export function destinations(en:boolean){
  return (['portal','db','map'] as const).map(id=>({...destination(id,en),aliases:aliases[id]}));
}
export function products(en:boolean) {
  return [
    {...destination('db',en),description:en?'Find observations by place and time. Trace each record back to its source.':'按地点与时间检索观测记录，追溯每条记录的数据来源。'},
    {...destination('map',en),description:en?'EonLociMap v0.1.2 supports 2D maps on Windows x64 and the web. 3D views and native mobile SDKs are planned.':'EonLociMap v0.1.2 支持 Windows x64 和 Web 二维地图。三维视图与原生移动 SDK 尚在规划中。'},
    {...destination('buddy',en),url:new URL(en?'en/software/':'software/',siteRoot).href,
      description:en?'Plan remote sensing and GIS experiments, review each step and verify the results.':'面向遥感与 GIS 分析，设计实验、审阅分析步骤并复核结果。'},
  ];
}
