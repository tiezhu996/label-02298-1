import { delay, successResponse } from '@/utils/request'
import type { ApiResponse, ReportDetail, TestResult, DimensionScore } from '@/types'

/**
 * 获取AI生成报告
 * @description GET /api/v1/reports/generate
 * @param result 测评结果
 */
export async function getReportApi(result: TestResult): Promise<ApiResponse<ReportDetail>> {
  await delay(1000)

  const ratio = result.totalScore / result.maxScore
  let riskLevel: 'low' | 'medium' | 'high' = 'low'
  if (ratio > 0.7) {
    riskLevel = 'high'
  } else if (ratio > 0.4) {
    riskLevel = 'medium'
  }

  const highDims = result.dimensions.filter(
    (d) => d.level === '重度' || d.level === '中度'
  )
  const mildDims = result.dimensions.filter((d) => d.level === '轻度')
  const normalDims = result.dimensions.filter(
    (d) => d.level === '正常' || d.level === '良好'
  )

  let aiAnalysis = `根据您的${result.scaleTitle}测评结果，整体心理健康状况处于${result.level}水平。\n\n`

  if (highDims.length > 0) {
    aiAnalysis += `**需重点关注：**\n`
    highDims.forEach((d, i) => {
      aiAnalysis += `${i + 1}. ${d.name}维度得分偏高，${d.desc}。建议及时寻求专业心理咨询帮助。\n`
    })
    aiAnalysis += '\n'
  }

  if (mildDims.length > 0) {
    aiAnalysis += `**轻度症状：**\n`
    mildDims.forEach((d, i) => {
      aiAnalysis += `${i + 1}. ${d.name}维度存在轻度倾向，${d.desc}。建议通过自我调节进行改善。\n`
    })
    aiAnalysis += '\n'
  }

  if (normalDims.length > 0) {
    aiAnalysis += `**积极方面：**\n`
    aiAnalysis += `- ${normalDims.map((d) => d.name).join('、')}维度状态良好，说明您在这些方面表现不错\n`
    aiAnalysis += '- 整体心理功能基本完好，具备较好的自我调节能力\n\n'
  }

  aiAnalysis += `**总结：**\n${result.levelDesc}`

  const recommendations = generateRecommendations(result, riskLevel)

  const chartData = result.dimensions.map((d) => ({
    name: d.name,
    value: d.score,
    max: d.maxScore,
  }))

  const report: ReportDetail = {
    id: result.id,
    testResult: result,
    aiAnalysis,
    riskLevel,
    recommendations,
    chartData,
  }

  return successResponse(report)
}

function generateRecommendations(
  result: TestResult,
  riskLevel: 'low' | 'medium' | 'high'
): string[] {
  const recs: string[] = []

  if (riskLevel === 'high') {
    recs.push('建议尽快预约专业心理咨询师进行评估和干预')
    recs.push('告知家人或朋友您的状态，寻求情感支持')
    recs.push('保持规律作息，避免熬夜和过度劳累')
  } else if (riskLevel === 'medium') {
    recs.push('建议保持每周3-4次有氧运动，每次30分钟以上')
    recs.push('每天进行15-20分钟的正念冥想或深呼吸练习')
    recs.push('建立规律的作息时间，保证充足睡眠')
  } else {
    recs.push('继续保持健康的生活方式和积极心态')
    recs.push('定期进行心理健康自测，关注自身状态变化')
    recs.push('保持良好的社交关系，与亲友保持沟通')
  }

  const highDims = result.dimensions.filter(
    (d) => d.level === '重度' || d.level === '中度'
  )
  if (highDims.length > 0) {
    recs.push(`针对${highDims.map((d) => d.name).join('、')}方面，建议进行专项训练`)
  }

  const mildDims = result.dimensions.filter((d) => d.level === '轻度')
  if (mildDims.length > 0) {
    recs.push(`关注${mildDims.map((d) => d.name).join('、')}方面的变化，及时调整`)
  }

  const goodDims = result.dimensions.filter((d) => d.level === '良好')
  if (goodDims.length > 0 && highDims.length === 0 && mildDims.length === 0) {
    recs.push(`${goodDims.map((d) => d.name).join('、')}方面表现良好，请继续保持`)
  }

  recs.push('如症状持续或加重，请及时寻求专业帮助')

  return recs
}
