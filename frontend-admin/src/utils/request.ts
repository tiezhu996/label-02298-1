import axios from 'axios'
import type { ApiResponse } from '@/types'

const service = axios.create({
  baseURL: '/api/v1',
  timeout: 10000,
})

service.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

service.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('请求失败:', error)
    return Promise.reject(error)
  }
)

export default service

/**
 * 模拟延迟，模拟真实网络请求
 * @param ms 延迟毫秒数
 */
export function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 构造成功响应
 */
export function successResponse<T>(data: T, message = 'success'): ApiResponse<T> {
  return { code: 200, message, data }
}
