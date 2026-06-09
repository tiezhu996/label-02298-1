import type {
  UserInfo, TestScale, Question, TestResult,
  ReportDetail, DashboardData, DimensionScore
} from '@/types'

/** 模拟用户数据 */
export const mockUsers: UserInfo[] = [
  {
    id: 1, username: 'user01', nickname: '张三', avatar: '',
    role: 'user', email: 'user01@test.com', phone: '13800000001', createdAt: '2026-01-15'
  },
  {
    id: 100, username: 'admin', nickname: '管理员', avatar: '',
    role: 'admin', email: 'admin@test.com', phone: '13800000000', createdAt: '2026-01-01'
  },
]

/** 模拟量表列表 */
export const mockScales: TestScale[] = [
  {
    id: 1001, title: 'SCL-90 症状自评量表', desc: '评估近一周内的心理健康状况，涵盖躯体化、强迫、人际敏感等9个维度',
    duration: 20, questionsCount: 90, category: 'mental_health',
    coverImage: '', tags: ['综合评估', '经典量表'], status: 'available'
  },
  {
    id: 1002, title: 'SDS 抑郁自评量表', desc: '由Zung编制，用于衡量抑郁状态的轻重程度及其在治疗中的变化',
    duration: 10, questionsCount: 20, category: 'depression',
    coverImage: '', tags: ['抑郁筛查', '快速评估'], status: 'available'
  },
  {
    id: 1003, title: 'SAS 焦虑自评量表', desc: '评估焦虑症状的严重程度，包含20个反映焦虑主观感受的项目',
    duration: 10, questionsCount: 20, category: 'anxiety',
    coverImage: '', tags: ['焦虑筛查', '快速评估'], status: 'available'
  },
  {
    id: 1004, title: '房树人绘画测试', desc: '通过绘画投射技术，深入了解个体的人格特征、情绪状态和内心世界',
    duration: 30, questionsCount: 1, category: 'creativity',
    coverImage: '', tags: ['投射测试', '绘画分析'], status: 'available'
  },
]
