<script setup lang="ts">
import { ref, onMounted, nextTick, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { getDashboardApi } from '@/api/adminApi'
import { useUserStore } from '@/stores/user'
import type { DashboardData } from '@/types'

const router = useRouter()
const userStore = useUserStore()
const data = ref<DashboardData | null>(null)
const loading = ref(true)
const isFullscreen = ref(false)

const pieRef = ref<HTMLDivElement | null>(null)
const trendRef = ref<HTMLDivElement | null>(null)
const deptRef = ref<HTMLDivElement | null>(null)
const usageRef = ref<HTMLDivElement | null>(null)
let charts: echarts.ECharts[] = []

onMounted(async () => {
  try {
    const res = await getDashboardApi()
    if (res.code === 200) {
      data.value = res.data
    }
  } finally {
    loading.value = false
    await nextTick()
    setTimeout(() => initCharts(), 200)
  }
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  charts.forEach((c) => c.dispose())
})

function handleResize() {
  charts.forEach((c) => c.resize())
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

function initCharts() {
  if (!data.value) return

  // 风险分布饼图
  if (pieRef.value && pieRef.value.offsetWidth > 0) {
    const pie = echarts.init(pieRef.value, undefined, { renderer: 'canvas' })
    charts.push(pie)
    pie.setOption({
      tooltip: { 
        trigger: 'item', 
        backgroundColor: 'rgba(21, 21, 37, 0.9)', 
        borderColor: '#2A2A3A', 
        textStyle: { color: '#F5F7FA' }, 
        extraCssText: 'backdrop-filter: blur(4px); box-shadow: 0 4px 12px rgba(0,0,0,0.4);' 
      },
      series: [{
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['50%', '50%'],
        label: { color: '#8899A6', fontSize: 12, formatter: '{b}\n{c}人' },
        data: data.value.riskDistribution.map((d) => ({
          name: d.level, value: d.count,
          itemStyle: { color: d.color },
        })),
      }],
    })
  }

  // 月度趋势
  if (trendRef.value && trendRef.value.offsetWidth > 0) {
    const trend = echarts.init(trendRef.value, undefined, { renderer: 'canvas' })
    charts.push(trend)
    trend.setOption({
      tooltip: { 
        trigger: 'axis', 
        backgroundColor: 'rgba(21, 21, 37, 0.9)', 
        borderColor: '#2A2A3A', 
        textStyle: { color: '#F5F7FA' }, 
        extraCssText: 'backdrop-filter: blur(4px); box-shadow: 0 4px 12px rgba(0,0,0,0.4);' 
      },
      grid: { top: 30, right: 20, bottom: 30, left: 50 },
      xAxis: {
        type: 'category',
        data: data.value.monthlyTrend.map((d) => d.month),
        axisLabel: { color: '#8899A6', fontSize: 11 },
        axisLine: { lineStyle: { color: '#2A2A3A' } },
      },
      yAxis: [
        { type: 'value', axisLabel: { color: '#8899A6' }, splitLine: { lineStyle: { color: '#2A2A3A', type: 'dashed', opacity: 0.3 } } },
        { type: 'value', axisLabel: { color: '#8899A6' }, splitLine: { show: false } },
      ],
      series: [
        {
          name: '测评人次', type: 'bar', barWidth: 20,
          data: data.value.monthlyTrend.map((d) => d.count),
          itemStyle: { 
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#00D1B2' }, 
              { offset: 1, color: 'rgba(0, 209, 178, 0.1)' }
            ]), 
            borderRadius: [4, 4, 0, 0] 
          },
        },
        {
          name: '平均分', type: 'line', yAxisIndex: 1, smooth: true,
          data: data.value.monthlyTrend.map((d) => d.avgScore),
          lineStyle: { color: '#40C4FF', width: 2 },
          itemStyle: { color: '#40C4FF' },
          areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(64, 196, 255, 0.2)' }, { offset: 1, color: 'rgba(64, 196, 255, 0)' }]) },
        },
      ],
    })
  }

  // 部门统计
  if (deptRef.value && deptRef.value.offsetWidth > 0) {
    const dept = echarts.init(deptRef.value, undefined, { renderer: 'canvas' })
    charts.push(dept)
    dept.setOption({
      tooltip: { 
        trigger: 'axis', 
        backgroundColor: 'rgba(21, 21, 37, 0.9)', 
        borderColor: '#2A2A3A', 
        textStyle: { color: '#F5F7FA' }, 
        extraCssText: 'backdrop-filter: blur(4px); box-shadow: 0 4px 12px rgba(0,0,0,0.4);' 
      },
      grid: { top: 20, right: 20, bottom: 40, left: 80 },
      xAxis: { type: 'value', axisLabel: { color: '#8899A6' }, splitLine: { lineStyle: { color: '#2A2A3A', opacity: 0.3 } } },
      yAxis: {
        type: 'category',
        data: data.value.departmentStats.map((d) => d.name),
        axisLabel: { color: '#8899A6', fontSize: 12 },
        axisLine: { lineStyle: { color: '#2A2A3A' } },
      },
      series: [
        {
          name: '已测评', type: 'bar', barWidth: 14,
          data: data.value.departmentStats.map((d) => d.tested),
          itemStyle: { color: '#00D1B2', borderRadius: [0, 4, 4, 0] },
        },
        {
          name: '总人数', type: 'bar', barWidth: 14,
          data: data.value.departmentStats.map((d) => d.total),
          itemStyle: { color: '#2A2A3A', borderRadius: [0, 4, 4, 0] },
        },
      ],
    })
  }

  // 量表使用
  if (usageRef.value && usageRef.value.offsetWidth > 0) {
    const usage = echarts.init(usageRef.value, undefined, { renderer: 'canvas' })
    charts.push(usage)
    usage.setOption({
      tooltip: { 
        trigger: 'item', 
        backgroundColor: 'rgba(21, 21, 37, 0.9)', 
        borderColor: '#2A2A3A', 
        textStyle: { color: '#F5F7FA' }, 
        extraCssText: 'backdrop-filter: blur(4px); box-shadow: 0 4px 12px rgba(0,0,0,0.4);' 
      },
      series: [{
        type: 'pie',
        radius: '65%',
        label: { color: '#8899A6', fontSize: 12, formatter: '{b}\n{c}次' },
        data: data.value.scaleUsage.map((d, i) => ({
          name: d.name, value: d.count,
          itemStyle: { color: ['#00D1B2', '#79FFEF', '#40C4FF', '#00E676'][i] },
        })),
      }],
    })
  }
}

function handleBack() {
  router.push('/')
}
</script>

<template>
  <div class="dashboard-page">
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>加载数据中...</p>
    </div>

    <template v-else-if="data">
      <!-- 顶栏 -->
      <header class="dash-header">
        <div class="dash-title">
          <span class="title-icon">📊</span>
          <h1>员工心理健康态势总览</h1>
        </div>
        <div class="dash-actions">
          <span class="time-label">{{ new Date().toLocaleString('zh-CN') }}</span>
          <button class="action-btn" @click="toggleFullscreen">{{ isFullscreen ? '退出全屏' : '全屏' }}</button>
          <button class="action-btn" @click="handleBack">返回</button>
        </div>
      </header>

      <!-- 统计卡片 -->
      <div class="stat-cards">
        <div class="stat-card">
          <span class="stat-label">员工总数</span>
          <span class="stat-value">{{ data.totalEmployees }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">已测评</span>
          <span class="stat-value accent">{{ data.testedCount }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">测评率</span>
          <span class="stat-value primary">{{ data.testRate }}%</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">高风险人数</span>
          <span class="stat-value danger">{{ data.riskDistribution.find(r => r.level === '重度')?.count || 0 }}</span>
        </div>
      </div>

      <!-- 图表区域 -->
      <div class="charts-grid">
        <div class="chart-card">
          <h3>风险等级分布</h3>
          <div ref="pieRef" class="chart-box"></div>
        </div>
        <div class="chart-card span-2">
          <h3>月度测评趋势</h3>
          <div ref="trendRef" class="chart-box"></div>
        </div>
        <div class="chart-card">
          <h3>部门测评统计</h3>
          <div ref="deptRef" class="chart-box"></div>
        </div>
        <div class="chart-card">
          <h3>量表使用分布</h3>
          <div ref="usageRef" class="chart-box"></div>
        </div>
        <!-- 预警列表 -->
        <div class="chart-card">
          <h3>⚠️ 近期预警</h3>
          <div class="alert-list">
            <div v-for="alert in data.recentAlerts" :key="alert.id" class="alert-item">
              <div class="alert-info">
                <span class="alert-name">{{ alert.employeeName }}</span>
                <span class="alert-dept">{{ alert.department }}</span>
              </div>
              <div class="alert-detail">
                <span>{{ alert.scaleTitle }}</span>
                <span :class="['alert-level', alert.riskLevel]">
                  {{ alert.riskLevel === 'high' ? '高风险' : '中风险' }}
                </span>
              </div>
              <span class="alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.dashboard-page {
  min-height: 100vh;
  background: $color-bg-deep;
  padding: 20px;
}

.loading-state {
  text-align: center;
  padding: 120px 0;
  color: $color-text-secondary;
  .spinner {
    width: 40px; height: 40px;
    border: 3px solid $color-border;
    border-top-color: $color-primary;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 12px;
  }
}
@keyframes spin { to { transform: rotate(360deg); } }

.dash-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 12px;
}

.dash-title {
  display: flex;
  align-items: center;
  gap: 12px;
  .title-icon { font-size: 28px; }
  h1 {
    font-size: 22px;
    font-weight: 700;
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.dash-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  .time-label { font-size: 13px; color: $color-text-secondary; }
}

.action-btn {
  padding: 6px 16px;
  background: rgba(255,255,255,0.05);
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  color: $color-text-secondary;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { border-color: $color-primary; color: $color-primary; }
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  .stat-label { font-size: 13px; color: $color-text-secondary; }
  .stat-value {
    font-size: 32px;
    font-weight: 800;
    color: $color-text;
    &.primary { color: $color-primary; }
    &.accent { color: $color-accent; }
    &.danger { color: $color-danger; }
  }
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.chart-card {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  padding: 20px;
  h3 { font-size: 14px; font-weight: 600; margin-bottom: 12px; }
  &.span-2 { grid-column: span 2; }
}

.chart-box {
  width: 100%;
  height: 280px;
}

.alert-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 280px;
  overflow-y: auto;
}

.alert-item {
  padding: 10px 12px;
  background: rgba(255,255,255,0.02);
  border-radius: $radius-sm;
  border-left: 3px solid $color-warning;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.alert-info {
  display: flex;
  gap: 8px;
  .alert-name { font-size: 14px; font-weight: 600; }
  .alert-dept { font-size: 12px; color: $color-text-secondary; }
}

.alert-detail {
  display: flex;
  gap: 8px;
  font-size: 12px;
  color: $color-text-secondary;
}

.alert-level {
  font-weight: 600;
  &.high { color: $color-danger; }
  &.medium { color: $color-warning; }
}

.alert-time {
  font-size: 11px;
  color: rgba($color-text-secondary, 0.6);
}

@media (max-width: 1024px) {
  .stat-cards { grid-template-columns: repeat(2, 1fr); }
  .charts-grid { grid-template-columns: 1fr; }
  .chart-card.span-2 { grid-column: span 1; }
}

@media (max-width: 768px) {
  .dashboard-page { padding: 12px; }
  .stat-cards { grid-template-columns: repeat(2, 1fr); }
}
</style>
