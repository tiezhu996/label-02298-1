import { delay, successResponse } from '@/utils/request'
import type { ApiResponse, ReportDetail, TestResult } from '@/types'

function resolveRiskLevel(level: string): 'low' | 'medium' | 'high' {
  if (level === '重度') return 'high'
  if (level === '中度') return 'medium'
  return 'low'
}

function buildAnalysis(result: TestResult): string {
  const highDims = result.dimensions.filter((d) => d.level === '中度' || d.level === '重度')
  const normalDims = result.dimensions.filter((d) => d.level === '正常' || d.level === '良好')

  let analysis = `根据您的${result.scaleTitle}测评结果，整体心理健康状况处于${result.level}水平。\n\n`

  if (highDims.length > 0) {
    analysis += '**需关注维度：**\n'
    highDims.forEach((d) => {
      analysis += `- ${d.name}：${d.desc}\n`
    })
    analysis += '\n'
  }

  if (normalDims.length > 0) {
    analysis += '**积极方面：**\n'
    normalDims.forEach((d) => {
      analysis += `- ${d.name}：${d.desc}\n`
    })
    analysis += '\n'
  }

  analysis += `**综合建议：**\n${result.suggestion}`

  return analysis
}

function buildRecommendations(result: TestResult): string[] {
  const recs: string[] = []

  const highDims = result.dimensions.filter((d) => d.level === '中度' || d.level === '重度')
  if (highDims.length > 0) {
    recs.push('建议及时寻求专业心理咨询师的帮助')
  }

  recs.push('每天进行15-20分钟正念冥想或放松练习')
  recs.push('保持每周3-4次有氧运动')
  recs.push('建立规律的作息时间，保证充足睡眠')

  if (result.dimensions.some((d) => d.name.includes('人际') || d.name.includes('社交'))) {
    recs.push('与信任的朋友或家人保持定期交流')
  }

  if (result.dimensions.some((d) => d.name.includes('焦虑') || d.name.includes('强迫'))) {
    recs.push('学习情绪管理技巧，如深呼吸和渐进式肌肉放松')
  }

  return recs
}

export async function getReportApi(result: TestResult): Promise<ApiResponse<ReportDetail>> {
  await delay(1000)

  const report: ReportDetail = {
    id: result.id,
    testResult: result,
    aiAnalysis: buildAnalysis(result),
    riskLevel: resolveRiskLevel(result.level),
    recommendations: buildRecommendations(result),
    chartData: result.dimensions.map((d) => ({
      name: d.name,
      value: d.score,
      max: d.maxScore,
    })),
  }

  return successResponse(report)
}
