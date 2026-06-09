import { delay, successResponse } from '@/utils/request'
import { mockScales } from '@/mock'
import { getQuestionsByScaleId } from '@/mock/questions'
import { mockScl90Result } from '@/mock/results'
import type {
  ApiResponse, PaginatedData, TestScale, Question,
  SubmitTestParams, TestResult, DimensionScore
} from '@/types'

/**
 * 获取测评量表列表
 * @description GET /api/v1/tests/list
 * @param category 可选分类筛选
 * @param page 页码
 * @param size 每页数量
 */
export async function getTestListApi(
  category?: string,
  page = 1,
  size = 10
): Promise<ApiResponse<PaginatedData<TestScale>>> {
  await delay(400)
  let list = [...mockScales]
  if (category) {
    list = list.filter((s) => s.category === category)
  }
  const start = (page - 1) * size
  const paged = list.slice(start, start + size)
  return successResponse({ list: paged, total: list.length, page, size })
}

/**
 * 获取量表题目
 * @description GET /api/v1/tests/:scaleId/questions
 * @param scaleId 量表ID
 */
export async function getTestQuestionsApi(scaleId: number): Promise<ApiResponse<Question[]>> {
  await delay(300)
  const questions = getQuestionsByScaleId(scaleId)
  if (questions.length === 0) {
    return { code: 404, message: '量表不存在或暂无题目', data: [] }
  }
  return successResponse(questions)
}

/**
 * 提交测评结果
 * @description POST /api/v1/tests/submit
 * @param params 提交参数
 */
export async function submitTestApi(params: SubmitTestParams): Promise<ApiResponse<TestResult>> {
  await delay(800)

  const totalScore = params.answers.reduce((sum, a) => sum + a.value, 0)
  const scale = mockScales.find((s) => s.id === params.scaleId)
  const maxScore = (scale?.questionsCount || 20) * 5

  let level = '正常'
  let levelDesc = '您的心理健康状况良好，请继续保持。'
  const ratio = totalScore / maxScore
  if (ratio > 0.7) {
    level = '重度'
    levelDesc = '您的测评结果显示存在较明显的心理困扰，强烈建议寻求专业帮助。'
  } else if (ratio > 0.5) {
    level = '中度'
    levelDesc = '您的测评结果显示存在一定程度的心理困扰，建议关注并适时寻求帮助。'
  } else if (ratio > 0.3) {
    level = '轻度'
    levelDesc = '您的心理健康状况总体良好，部分方面存在轻度症状。'
  }

  // 根据量表类型生成维度得分
  let dimensions: DimensionScore[] = []
  if (params.scaleId === 1001) {
    dimensions = mockScl90Result.dimensions
  } else if (params.scaleId === 1002) {
    dimensions = [
      { name: '精神性-情感症状', score: Math.round(totalScore * 0.4), maxScore: 32, level, desc: '情绪低落、兴趣减退等' },
      { name: '躯体性障碍', score: Math.round(totalScore * 0.35), maxScore: 28, level, desc: '睡眠、食欲、疲劳等' },
      { name: '精神运动性障碍', score: Math.round(totalScore * 0.25), maxScore: 20, level, desc: '思维迟缓、活动减少等' },
    ]
  } else if (params.scaleId === 1003) {
    dimensions = [
      { name: '躯体性焦虑', score: Math.round(totalScore * 0.5), maxScore: 40, level, desc: '身体紧张、心跳加速等' },
      { name: '精神性焦虑', score: Math.round(totalScore * 0.5), maxScore: 40, level, desc: '担忧、恐惧、不安等' },
    ]
  }

  const result: TestResult = {
    id: Date.now(),
    scaleId: params.scaleId,
    scaleTitle: scale?.title || '未知量表',
    totalScore,
    maxScore,
    level,
    levelDesc,
    dimensions,
    suggestion: '建议保持健康的生活方式，如有需要请咨询专业心理咨询师。',
    completedAt: new Date().toLocaleString('zh-CN'),
  }
  return successResponse(result)
}
