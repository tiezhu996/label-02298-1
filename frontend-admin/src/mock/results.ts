import type { TestResult, ReportDetail, DashboardData } from '@/types'

/** 模拟 SCL-90 测评结果 */
export const mockScl90Result: TestResult = {
  id: 1,
  scaleId: 1001,
  scaleTitle: 'SCL-90 症状自评量表',
  totalScore: 145,
  maxScore: 450,
  level: '轻度',
  levelDesc: '您的心理健康状况总体良好，部分维度存在轻度症状，建议关注自身情绪变化。',
  dimensions: [
    { name: '躯体化', score: 15, maxScore: 60, level: '正常', desc: '身体不适感在正常范围内' },
    { name: '强迫症状', score: 22, maxScore: 50, level: '轻度', desc: '存在轻微的强迫思维倾向' },
    { name: '人际敏感', score: 18, maxScore: 45, level: '轻度', desc: '对人际关系有一定敏感性' },
    { name: '抑郁', score: 20, maxScore: 65, level: '正常', desc: '情绪状态基本稳定' },
    { name: '焦虑', score: 16, maxScore: 50, level: '正常', desc: '焦虑水平在正常范围' },
    { name: '敌对', score: 12, maxScore: 30, level: '轻度', desc: '偶有烦躁情绪' },
    { name: '恐怖', score: 10, maxScore: 35, level: '正常', desc: '无明显恐惧症状' },
    { name: '偏执', score: 14, maxScore: 30, level: '轻度', desc: '对他人信任度略低' },
    { name: '精神病性', score: 8, maxScore: 50, level: '正常', desc: '精神状态正常' },
  ],
  suggestion: '建议保持规律作息，适当运动，如持续感到不适可寻求专业心理咨询。',
  completedAt: '2026-02-09 14:30:00',
}

/** 模拟报告详情 */
export const mockReportDetail: ReportDetail = {
  id: 1,
  testResult: mockScl90Result,
  aiAnalysis: `根据您的SCL-90测评结果，整体心理健康状况处于轻度水平。

**主要发现：**
1. 强迫症状维度得分偏高，可能表现为反复检查、难以控制的想法等。建议尝试正念冥想练习，帮助减少反刍思维。
2. 人际敏感维度存在轻度倾向，可能在社交场合中感到不自在。建议逐步扩大社交圈，练习自信表达。
3. 偏执维度略高，可能对他人意图有过度解读的倾向。建议培养换位思考的习惯。

**积极方面：**
- 抑郁和焦虑维度均在正常范围，说明您的情绪调节能力较好
- 恐怖和精神病性维度正常，整体心理功能完好

**建议：**
- 每天进行15-20分钟的放松练习
- 保持规律的运动习惯（每周3-4次）
- 建立良好的社交支持网络
- 如症状持续或加重，建议寻求专业心理咨询`,
  riskLevel: 'low',
  recommendations: [
    '每天进行15-20分钟正念冥想',
    '保持每周3-4次有氧运动',
    '建立规律的作息时间',
    '与信任的朋友保持定期交流',
    '学习情绪管理技巧',
  ],
  chartData: [
    { name: '躯体化', value: 15, max: 60 },
    { name: '强迫症状', value: 22, max: 50 },
    { name: '人际敏感', value: 18, max: 45 },
    { name: '抑郁', value: 20, max: 65 },
    { name: '焦虑', value: 16, max: 50 },
    { name: '敌对', value: 12, max: 30 },
    { name: '恐怖', value: 10, max: 35 },
    { name: '偏执', value: 14, max: 30 },
    { name: '精神病性', value: 8, max: 50 },
  ],
}

/** 模拟管理员大屏数据 */
export const mockDashboardData: DashboardData = {
  totalEmployees: 1280,
  testedCount: 956,
  testRate: 74.7,
  riskDistribution: [
    { level: '正常', count: 612, color: '#00D1B2' },
    { level: '轻度', count: 218, color: '#79FFEF' },
    { level: '中度', count: 98, color: '#FFAB00' },
    { level: '重度', count: 28, color: '#FF5252' },
  ],
  departmentStats: [
    { name: '研发部', tested: 180, total: 220, avgScore: 132 },
    { name: '市场部', tested: 95, total: 120, avgScore: 148 },
    { name: '运营部', tested: 110, total: 140, avgScore: 125 },
    { name: '人力资源', tested: 45, total: 50, avgScore: 118 },
    { name: '财务部', tested: 38, total: 45, avgScore: 122 },
    { name: '设计部', tested: 72, total: 85, avgScore: 140 },
    { name: '产品部', tested: 88, total: 100, avgScore: 135 },
    { name: '客服部', tested: 120, total: 150, avgScore: 155 },
  ],
  monthlyTrend: [
    { month: '2025-09', count: 120, avgScore: 138 },
    { month: '2025-10', count: 156, avgScore: 135 },
    { month: '2025-11', count: 189, avgScore: 132 },
    { month: '2025-12', count: 210, avgScore: 130 },
    { month: '2026-01', count: 245, avgScore: 128 },
    { month: '2026-02', count: 36, avgScore: 126 },
  ],
  recentAlerts: [
    { id: 1, employeeName: '李**', department: '研发部', scaleTitle: 'SCL-90', riskLevel: 'high', score: 268, time: '2026-02-09 10:30' },
    { id: 2, employeeName: '王**', department: '客服部', scaleTitle: 'SDS', riskLevel: 'high', score: 72, time: '2026-02-09 09:15' },
    { id: 3, employeeName: '赵**', department: '市场部', scaleTitle: 'SAS', riskLevel: 'medium', score: 58, time: '2026-02-08 16:40' },
    { id: 4, employeeName: '陈**', department: '设计部', scaleTitle: 'SCL-90', riskLevel: 'medium', score: 195, time: '2026-02-08 14:20' },
    { id: 5, employeeName: '刘**', department: '运营部', scaleTitle: 'SDS', riskLevel: 'medium', score: 55, time: '2026-02-07 11:00' },
  ],
  scaleUsage: [
    { name: 'SCL-90', count: 420 },
    { name: 'SDS', count: 310 },
    { name: 'SAS', count: 285 },
    { name: '房树人', count: 145 },
  ],
}
