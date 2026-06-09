import { delay, successResponse } from '@/utils/request'
import { mockUsers } from '@/mock'
import type { ApiResponse, LoginParams, LoginResult, RegisterParams, UserInfo } from '@/types'

/**
 * 用户登录
 * @description POST /api/v1/auth/login
 * @param params 登录参数
 * @returns 登录结果（token + 用户信息）
 */
export async function loginApi(params: LoginParams): Promise<ApiResponse<LoginResult>> {
  await delay(500)
  const user = mockUsers.find(
    (u) => u.username === params.username && params.password === '123456'
  )
  if (!user) {
    return { code: 401, message: '用户名或密码错误', data: null as any }
  }
  return successResponse({
    token: `mock-token-${user.id}-${Date.now()}`,
    userInfo: user,
  })
}

/**
 * 用户注册
 * @description POST /api/v1/auth/register
 */
export async function registerApi(params: RegisterParams): Promise<ApiResponse<UserInfo>> {
  await delay(500)
  const exists = mockUsers.find((u) => u.username === params.username)
  if (exists) {
    return { code: 400, message: '用户名已存在', data: null as any }
  }
  const newUser: UserInfo = {
    id: Date.now(),
    username: params.username,
    nickname: params.nickname,
    avatar: '',
    role: 'user',
    email: params.email,
    phone: '',
    createdAt: new Date().toISOString().slice(0, 10),
  }
  return successResponse(newUser)
}
