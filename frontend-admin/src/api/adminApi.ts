import { delay, successResponse } from '@/utils/request'
import { mockDashboardData } from '@/mock/results'
import type { ApiResponse, DashboardData } from '@/types'

/**
 * 获取管理员数据大屏
 * @description GET /api/v1/admin/dashboard
 */
export async function getDashboardApi(): Promise<ApiResponse<DashboardData>> {
  await delay(600)
  return successResponse(mockDashboardData)
}
