<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import type { ChartDataItem } from '@/types'

interface Props {
  data: ChartDataItem[]
  type?: 'radar' | 'bar'
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'radar',
  height: '320px',
})

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chart?.dispose()
})

watch(() => props.data, () => initChart(), { deep: true })

function handleResize() {
  chart?.resize()
}

function initChart() {
  if (!chartRef.value || !props.data.length) return
  if (chart) chart.dispose()
  chart = echarts.init(chartRef.value)

  if (props.type === 'radar') {
    chart.setOption({
      color: ['#5D9C76'],
      radar: {
        indicator: props.data.map((d) => ({ name: d.name, max: d.max })),
        shape: 'polygon',
        axisName: { color: '#607D8B', fontSize: 11 },
        splitArea: { areaStyle: { color: ['rgba(93, 156, 118, 0.05)', 'rgba(93, 156, 118, 0.1)'] } },
        splitLine: { lineStyle: { color: '#E0E6ED' } },
        axisLine: { lineStyle: { color: '#E0E6ED' } },
      },
      series: [{
        type: 'radar',
        data: [{
          value: props.data.map((d) => d.value),
          areaStyle: { color: 'rgba(93, 156, 118, 0.2)' },
          lineStyle: { color: '#5D9C76', width: 2 },
          itemStyle: { color: '#5D9C76' },
        }],
      }],
    })
  } else {
    chart.setOption({
      grid: { top: 20, right: 20, bottom: 40, left: 50 },
      xAxis: {
        type: 'category',
        data: props.data.map((d) => d.name),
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
        data: props.data.map((d) => ({
          value: d.value,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#5D9C76' },
              { offset: 1, color: 'rgba(93, 156, 118, 0.3)' },
            ]),
            borderRadius: [4, 4, 0, 0],
          },
        })),
        barWidth: 24,
        label: { show: true, position: 'top', color: '#5D9C76', fontSize: 12 },
      }],
    })
  }
}
</script>

<template>
  <div ref="chartRef" :style="{ width: '100%', height }"></div>
</template>
