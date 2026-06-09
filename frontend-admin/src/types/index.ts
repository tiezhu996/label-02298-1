/** 通用响应结构 */
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

/** 分页响应 */
export interface PaginatedData<T> {
  list: T[]
  total: number
  page: number
  size: number
}

/** 用户信息 */
export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar: string
  role: 'user' | 'admin'
  email: string
  phone: string
  createdAt: string
}

/** 登录请求参数 */
export interface LoginParams {
  username: string
  password: string
}

/** 登录响应 */
export interface LoginResult {
  token: string
  userInfo: UserInfo
}

/** 注册请求参数 */
export interface RegisterParams {
  username: string
  password: string
  nickname: string
  email: string
}

/** 测评量表 */
export interface TestScale {
  id: number
  title: string
  desc: string
  duration: number
  questionsCount: number
  category: string
  coverImage: string
  tags: string[]
  status: 'available' | 'completed' | 'locked'
}

/** 量表题目选项 */
export interface QuestionOption {
  label: string
  value: number
}

/** 量表题目 */
export interface Question {
  id: number
  scaleId: number
  index: number
  content: string
  options: QuestionOption[]
  category?: string
}

/** 提交测评参数 */
export interface SubmitTestParams {
  scaleId: number
  answers: { questionId: number; value: number }[]
  duration: number
}

/** 测评结果 */
export interface TestResult {
  id: number
  scaleId: number
  scaleTitle: string
  totalScore: number
  maxScore: number
  level: string
  levelDesc: string
  dimensions: DimensionScore[]
  suggestion: string
  completedAt: string
}

/** 维度得分 */
export interface DimensionScore {
  name: string
  score: number
  maxScore: number
  level: string
  desc: string
}

/** 报告详情 */
export interface ReportDetail {
  id: number
  testResult: TestResult
  aiAnalysis: string
  riskLevel: 'low' | 'medium' | 'high'
  recommendations: string[]
  chartData: ChartDataItem[]
}

/** 图表数据项 */
export interface ChartDataItem {
  name: string
  value: number
  max: number
}

/** 管理员大屏数据 */
export interface DashboardData {
  totalEmployees: number
  testedCount: number
  testRate: number
  riskDistribution: { level: string; count: number; color: string }[]
  departmentStats: { name: string; tested: number; total: number; avgScore: number }[]
  monthlyTrend: { month: string; count: number; avgScore: number }[]
  recentAlerts: AlertItem[]
  scaleUsage: { name: string; count: number }[]
}

/** 预警项 */
export interface AlertItem {
  id: number
  employeeName: string
  department: string
  scaleTitle: string
  riskLevel: 'medium' | 'high'
  score: number
  time: string
}

/** 绘画测试数据 */
export interface DrawingTestData {
  scaleId: number
  imageData: string
  duration: number
}
