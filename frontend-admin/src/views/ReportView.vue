<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { getReportApi } from '@/api/reportApi'
import { useTestStore } from '@/stores/test'
import type { ReportDetail } from '@/types'

const router = useRouter()
const testStore = useTestStore()
const report = ref<ReportDetail | null>(null)
const loading = ref(true)
const radarRef = ref<HTMLDivElement | null>(null)
const barRef = ref<HTMLDivElement | null>(null)

function mapRiskLevel(level: string): 'low' | 'medium' | 'high' {
  if (level === '重度') return 'high'
  if (level === '中度') return 'medium'
  return 'low'
}

onMounted(async () => {
  const result = testStore.latestResult
  if (!result) {
    router.push('/')
    return
  }
  try {
    // 仍调用接口拿 AI 分析与改善建议作为参考文本
    const res = await getReportApi(result.id)
    const remote = res.code === 200 ? res.data : null
    // 报告核心数据（总分、维度、图表、风险）一律以本次测评结果为准，
    // 避免刷新或多次测评后页面展示固定 mock 示例数据
    report.value = {
      id: result.id,
      testResult: result,
      riskLevel: mapRiskLevel(result.level),
      chartData: result.dimensions.map((d) => ({
        name: d.name,
        value: d.score,
        max: d.maxScore,
      })),
      aiAnalysis: remote?.aiAnalysis ?? result.levelDesc,
      recommendations: remote?.recommendations ?? (result.suggestion ? [result.suggestion] : []),
    }
  } finally {
    loading.value = false
    // 等待 DOM 完全渲染后再初始化图表
    await nextTick()
    setTimeout(() => initCharts(), 200)
  }
})

function initCharts() {
  if (!report.value) return
  const { chartData } = report.value

  // 雷达图
  if (radarRef.value && radarRef.value.offsetWidth > 0) {
    const radar = echarts.init(radarRef.value, undefined, { renderer: 'canvas' })
    radar.setOption({
      color: ['#5D9C76'],
      radar: {
        indicator: chartData.map((d) => ({ name: d.name, max: d.max })),
        shape: 'polygon',
        axisName: { color: '#607D8B', fontSize: 12 },
        splitArea: { areaStyle: { color: ['rgba(93, 156, 118, 0.02)', 'rgba(93, 156, 118, 0.05)'] } },
        splitLine: { lineStyle: { color: '#E0E6ED' } },
        axisLine: { lineStyle: { color: '#E0E6ED' } },
      },
      series: [{
        type: 'radar',
        data: [{
          value: chartData.map((d) => d.value),
          name: '得分',
          areaStyle: { color: 'rgba(93, 156, 118, 0.2)' },
          lineStyle: { color: '#5D9C76', width: 2 },
          itemStyle: { color: '#5D9C76' },
        }],
      }],
    })
    window.addEventListener('resize', () => radar.resize())
  }

  // 柱状图
  if (barRef.value && barRef.value.offsetWidth > 0) {
    const bar = echarts.init(barRef.value, undefined, { renderer: 'canvas' })
    bar.setOption({
      grid: { top: 20, right: 20, bottom: 40, left: 60 },
      xAxis: {
        type: 'category',
        data: chartData.map((d) => d.name),
        axisLabel: { color: '#607D8B', fontSize: 11, rotate: 30 },
        axisLine: { lineStyle: { color: '#E0E6ED' } },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#607D8B' },
        splitLine: { lineStyle: { color: '#E0E6ED' } },
      },
      series: [{
        type: 'bar',
        data: chartData.map((d) => ({
          value: d.value,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#5D9C76' },
              { offset: 1, color: 'rgba(93, 156, 118, 0.2)' },
            ]),
            borderRadius: [4, 4, 0, 0],
          },
        })),
        barWidth: 24,
        label: { show: true, position: 'top', color: '#6B8E9F', fontSize: 12 },
      }],
    })
    window.addEventListener('resize', () => bar.resize())
  }
}

function handleExportPdf() {
  ElMessage.info('PDF导出功能将在后端对接后启用')
}
</script>

<template>
  <div class="report-page">
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>正在生成报告...</p>
    </div>

    <template v-else-if="report">
      <div class="report-header">
        <h1>个人心理健康报告</h1>
        <div class="header-meta">
          <span>{{ report.testResult.scaleTitle }}</span>
          <span>{{ report.testResult.completedAt }}</span>
        </div>
        <button class="export-btn" @click="handleExportPdf">📄 导出PDF</button>
      </div>

      <!-- 总览 -->
      <div class="overview-card">
        <div class="overview-score">
          <span class="score">{{ report.testResult.totalScore }}</span>
          <span class="max">/ {{ report.testResult.maxScore }}</span>
        </div>
        <div class="overview-info">
          <span :class="['risk-badge', report.riskLevel]">
            {{ { low: '低风险', medium: '中风险', high: '高风险' }[report.riskLevel] }}
          </span>
          <p>{{ report.testResult.levelDesc }}</p>
        </div>
      </div>

      <!-- 图表 -->
      <div class="charts-row">
        <div class="chart-card">
          <h3>维度雷达图</h3>
          <div ref="radarRef" class="chart-container"></div>
        </div>
        <div class="chart-card">
          <h3>维度得分</h3>
          <div ref="barRef" class="chart-container"></div>
        </div>
      </div>

      <!-- AI 分析 -->
      <div class="analysis-card">
        <h3>🤖 AI 智能分析</h3>
        <div class="analysis-content" v-html="report.aiAnalysis.replace(/\n/g, '<br/>')"></div>
      </div>

      <!-- 建议 -->
      <div class="recommend-card">
        <h3>💡 改善建议</h3>
        <ul class="recommend-list">
          <li v-for="(rec, i) in report.recommendations" :key="i">{{ rec }}</li>
        </ul>
      </div>

      <div class="back-area">
        <button class="btn-outline" @click="router.push('/')">返回首页</button>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.report-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 24px 80px;
}

.loading-state {
  text-align: center;
  padding: 80px 0;
  color: $color-text-secondary;
  .spinner {
    width: 36px; height: 36px;
    border: 3px solid $color-border;
    border-top-color: $color-primary;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 12px;
  }
}
@keyframes spin { to { transform: rotate(360deg); } }

.report-header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 28px;
  h1 {
    font-size: 24px;
    font-weight: 700;
    flex: 1;
  }
  .header-meta {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: $color-text-secondary;
  }
}

.export-btn {
  padding: 8px 20px;
  background: rgba(255,255,255,0.05);
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  color: $color-text;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { border-color: $color-primary; color: $color-primary; }
}

.overview-card {
  display: flex;
  align-items: center;
  gap: 32px;
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 32px;
  margin-bottom: 24px;
}

.overview-score {
  .score {
    font-size: 56px;
    font-weight: 800;
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .max { font-size: 18px; color: $color-text-secondary; }
}

.overview-info {
  flex: 1;
  p { color: $color-text-secondary; font-size: 14px; line-height: 1.6; margin-top: 8px; }
}

.risk-badge {
  display: inline-block;
  padding: 4px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  &.low { background: rgba($color-success, 0.15); color: $color-success; }
  &.medium { background: rgba($color-warning, 0.15); color: $color-warning; }
  &.high { background: rgba($color-danger, 0.15); color: $color-danger; }
}

.charts-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.chart-card {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 24px;
  h3 { font-size: 15px; font-weight: 600; margin-bottom: 16px; }
}

.chart-container {
  width: 100%;
  height: 320px;
}

.analysis-card, .recommend-card {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 28px;
  margin-bottom: 20px;
  h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
}

.analysis-content {
  color: $color-text-secondary;
  font-size: 14px;
  line-height: 1.8;
}

.recommend-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  li {
    padding: 12px 16px;
    background: rgba($color-primary, 0.05);
    border-left: 3px solid $color-primary;
    border-radius: 0 $radius-sm $radius-sm 0;
    color: $color-text-secondary;
    font-size: 14px;
  }
}

.back-area {
  text-align: center;
  margin-top: 32px;
}

.btn-outline {
  padding: 12px 32px;
  background: transparent;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  color: $color-text;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { border-color: $color-primary; color: $color-primary; }
}

@media (max-width: 768px) {
  .charts-row { grid-template-columns: 1fr; }
  .overview-card { flex-direction: column; text-align: center; }
  .overview-score .score { font-size: 42px; }
}
</style>
