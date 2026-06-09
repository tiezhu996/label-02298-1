import { delay, successResponse } from '@/utils/request'
import { mockReportDetail } from '@/mock/results'
import type { ApiResponse, ReportDetail } from '@/types'

/**
 * 获取AI生成报告
 * @description GET /api/v1/reports/generate
 * @param resultId 测评结果ID
 */
export async function getReportApi(resultId: number): Promise<ApiResponse<ReportDetail>> {
  await delay(1000)
  return successResponse({ ...mockReportDetail, id: resultId })
}
