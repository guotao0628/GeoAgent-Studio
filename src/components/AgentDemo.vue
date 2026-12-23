<script setup lang="ts">
import { computed, ref } from 'vue';

const tasks = [
  {
    title: '土地覆盖变化',
    prompt: '分析某区域近十年的土地覆盖变化',
    steps: ['确认研究区域与时间范围', '筛选多时相遥感数据', '执行变化检测与空间统计', '生成地图、指标与证据'],
    result: '变化热区已标注，等待人工确认输出阈值。',
  },
  {
    title: '城市扩张分析',
    prompt: '比较2015与2025年的城市建成区扩张',
    steps: ['载入两期影像与行政区', '统一投影、分辨率和质量掩膜', '提取建成区并计算变化', '输出扩张地图与统计表'],
    result: '已形成前后时相对比，空间结果可导出为GeoPackage。',
  },
  {
    title: '灾害响应',
    prompt: '评估强降雨后可能受影响的区域',
    steps: ['确认降雨时段与影响范围', '读取地形、河网和土地利用', '调用空间叠加与风险规则', '生成分级地图和复核清单'],
    result: '风险分级已完成，缺少现场数据时会标记为不确定。',
  },
];

const selected = ref(0);
const running = ref(false);
const activeStep = ref(2);
const current = computed(() => tasks[selected.value]);

function choose(index: number) {
  selected.value = index;
  running.value = false;
  activeStep.value = 2;
}

function runPlan() {
  running.value = true;
  activeStep.value = 2;
  window.setTimeout(() => {
    running.value = false;
    activeStep.value = 3;
  }, 700);
}
</script>

<template>
  <div class="agent-demo">
    <div class="demo-taskbar">
      <button v-for="(task, index) in tasks" :key="task.title" class="demo-task" :class="{ active: selected === index }" @click="choose(index)">
        <span>{{ String(index + 1).padStart(2, '0') }}</span>{{ task.title }}
      </button>
    </div>
    <div class="demo-body">
      <div class="demo-request">
        <div class="demo-label">任务输入 / USER INTENT</div>
        <p>“{{ current.prompt }}”</p>
        <div class="demo-controls">
          <span class="offline-pill"><i></i> 离线教学模板</span>
          <button class="run-button" :disabled="running" @click="runPlan">{{ running ? '正在规划…' : '运行计划' }}</button>
        </div>
      </div>
      <div class="demo-plan">
        <div class="demo-label">可审阅计划 / REVIEWABLE PLAN</div>
        <div v-for="(step, index) in current.steps" :key="step" class="plan-row">
          <span class="plan-index" :class="{ done: index < activeStep, active: index === activeStep }">{{ index < activeStep ? '✓' : String(index + 1).padStart(2, '0') }}</span>
          <span class="plan-text">{{ step }}</span>
          <span class="plan-state">{{ index < activeStep ? '完成' : index === activeStep ? '当前' : '待执行' }}</span>
        </div>
        <div class="demo-result-note"><b>结果检查</b>{{ current.result }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.agent-demo { overflow: hidden; border: 1px solid rgba(255,255,255,0.15); border-radius: 18px; background: #f8fbfa; }
.demo-taskbar { display: flex; gap: 8px; padding: 10px; border-bottom: 1px solid rgba(9,34,54,0.1); background: #edf5f3; }
.demo-task { flex: 1; padding: 12px 10px; border: 0; border-radius: 10px; color: #607787; background: transparent; cursor: pointer; font-size: 0.8rem; font-weight: 800; text-align: left; }
.demo-task span { display: block; margin-bottom: 5px; color: #1bd0b7; font-size: 0.66rem; letter-spacing: .1em; }
.demo-task.active { color: #092236; background: white; box-shadow: 0 5px 18px rgba(9,34,54,.08); }
.demo-body { display: grid; grid-template-columns: .82fr 1.18fr; gap: 0; }
.demo-request, .demo-plan { padding: 25px; }
.demo-request { border-right: 1px solid rgba(9,34,54,.1); background: #f4f9f8; }
.demo-label { color: #78909f; font-size: .66rem; font-weight: 900; letter-spacing: .13em; }
.demo-request p { min-height: 116px; margin: 18px 0; color: #092236; font-size: 1.35rem; font-weight: 800; line-height: 1.28; letter-spacing: -.035em; }
.demo-controls { display: grid; gap: 12px; }
.offline-pill { display: inline-flex; align-items: center; gap: 8px; color: #527181; font-size: .74rem; font-weight: 800; }
.offline-pill i { width: 7px; height: 7px; border-radius: 50%; background: #f3b85f; }
.run-button { padding: 11px 14px; border: 0; border-radius: 9px; color: #092236; background: #1bd0b7; cursor: pointer; font-size: .8rem; font-weight: 900; }
.run-button:disabled { cursor: wait; opacity: .64; }
.plan-row { display: grid; grid-template-columns: 26px 1fr auto; gap: 10px; align-items: center; min-height: 51px; border-bottom: 1px solid rgba(9,34,54,.08); }
.plan-index { display: grid; place-items: center; width: 24px; height: 24px; border: 1px solid #d8e5e3; border-radius: 50%; color: #8ba0aa; font-size: .67rem; font-weight: 900; }
.plan-index.done { border-color: #1bd0b7; color: #092236; background: #1bd0b7; }
.plan-index.active { border-color: #f3b85f; color: #7a4b10; background: #fff1d8; }
.plan-text { color: #304b5e; font-size: .82rem; line-height: 1.4; }
.plan-state { color: #90a2ad; font-size: .66rem; }
.demo-result-note { margin-top: 17px; padding: 11px 13px; border-radius: 9px; color: #516c7d; background: #edf8f5; font-size: .75rem; line-height: 1.55; }
.demo-result-note b { display: block; margin-bottom: 4px; color: #092236; font-size: .68rem; letter-spacing: .08em; text-transform: uppercase; }
@media (max-width: 700px) { .demo-body { grid-template-columns: 1fr; } .demo-request { border-right: 0; border-bottom: 1px solid rgba(9,34,54,.1); } .demo-taskbar { overflow-x: auto; } .demo-task { min-width: 120px; } }
</style>

