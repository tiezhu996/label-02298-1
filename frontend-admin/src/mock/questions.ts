import type { Question } from '@/types'

const scl90Options = [
  { label: '没有', value: 1 },
  { label: '很轻', value: 2 },
  { label: '中等', value: 3 },
  { label: '偏重', value: 4 },
  { label: '严重', value: 5 },
]

/** SCL-90 模拟题目（取前20题作为演示） */
export const mockScl90Questions: Question[] = [
  { id: 1, scaleId: 1001, index: 1, content: '头痛', options: scl90Options, category: '躯体化' },
  { id: 2, scaleId: 1001, index: 2, content: '神经过敏，心中不踏实', options: scl90Options, category: '强迫症状' },
  { id: 3, scaleId: 1001, index: 3, content: '头脑中有不必要的想法或字句盘旋', options: scl90Options, category: '强迫症状' },
  { id: 4, scaleId: 1001, index: 4, content: '头昏或昏倒', options: scl90Options, category: '躯体化' },
  { id: 5, scaleId: 1001, index: 5, content: '对异性的兴趣减退', options: scl90Options, category: '人际敏感' },
  { id: 6, scaleId: 1001, index: 6, content: '对旁人责备求全', options: scl90Options, category: '敌对' },
  { id: 7, scaleId: 1001, index: 7, content: '感到别人能控制你的思想', options: scl90Options, category: '偏执' },
  { id: 8, scaleId: 1001, index: 8, content: '责怪别人制造麻烦', options: scl90Options, category: '敌对' },
  { id: 9, scaleId: 1001, index: 9, content: '忘性大', options: scl90Options, category: '强迫症状' },
  { id: 10, scaleId: 1001, index: 10, content: '担心自己的衣饰整齐及仪态的端正', options: scl90Options, category: '强迫症状' },
  { id: 11, scaleId: 1001, index: 11, content: '容易烦恼和激动', options: scl90Options, category: '敌对' },
  { id: 12, scaleId: 1001, index: 12, content: '胸痛', options: scl90Options, category: '躯体化' },
  { id: 13, scaleId: 1001, index: 13, content: '害怕空旷的场所或街道', options: scl90Options, category: '恐怖' },
  { id: 14, scaleId: 1001, index: 14, content: '感到自己的精力下降，活动减慢', options: scl90Options, category: '抑郁' },
  { id: 15, scaleId: 1001, index: 15, content: '想结束自己的生命', options: scl90Options, category: '抑郁' },
  { id: 16, scaleId: 1001, index: 16, content: '听到旁人听不到的声音', options: scl90Options, category: '精神病性' },
  { id: 17, scaleId: 1001, index: 17, content: '发抖', options: scl90Options, category: '焦虑' },
  { id: 18, scaleId: 1001, index: 18, content: '感到大多数人都不可信任', options: scl90Options, category: '偏执' },
  { id: 19, scaleId: 1001, index: 19, content: '胃口不好', options: scl90Options, category: '躯体化' },
  { id: 20, scaleId: 1001, index: 20, content: '容易哭泣', options: scl90Options, category: '抑郁' },
]

const sdsOptions = [
  { label: '没有或很少时间', value: 1 },
  { label: '少部分时间', value: 2 },
  { label: '相当多时间', value: 3 },
  { label: '绝大部分或全部时间', value: 4 },
]

/** SDS 模拟题目 */
export const mockSdsQuestions: Question[] = [
  { id: 101, scaleId: 1002, index: 1, content: '我觉得闷闷不乐，情绪低沉', options: sdsOptions },
  { id: 102, scaleId: 1002, index: 2, content: '我觉得一天之中早晨最好', options: sdsOptions },
  { id: 103, scaleId: 1002, index: 3, content: '我一阵阵哭出来或觉得想哭', options: sdsOptions },
  { id: 104, scaleId: 1002, index: 4, content: '我晚上睡眠不好', options: sdsOptions },
  { id: 105, scaleId: 1002, index: 5, content: '我吃的跟平常一样多', options: sdsOptions },
  { id: 106, scaleId: 1002, index: 6, content: '我与异性密切接触时和以往一样感到愉快', options: sdsOptions },
  { id: 107, scaleId: 1002, index: 7, content: '我发觉我的体重在下降', options: sdsOptions },
  { id: 108, scaleId: 1002, index: 8, content: '我有便秘的苦恼', options: sdsOptions },
  { id: 109, scaleId: 1002, index: 9, content: '我心跳比平常快', options: sdsOptions },
  { id: 110, scaleId: 1002, index: 10, content: '我无缘无故地感到疲乏', options: sdsOptions },
  { id: 111, scaleId: 1002, index: 11, content: '我的头脑跟平常一样清楚', options: sdsOptions },
  { id: 112, scaleId: 1002, index: 12, content: '我觉得经常做的事情并没有困难', options: sdsOptions },
  { id: 113, scaleId: 1002, index: 13, content: '我觉得不安而平静不下来', options: sdsOptions },
  { id: 114, scaleId: 1002, index: 14, content: '我对将来抱有希望', options: sdsOptions },
  { id: 115, scaleId: 1002, index: 15, content: '我比平常容易生气激动', options: sdsOptions },
  { id: 116, scaleId: 1002, index: 16, content: '我觉得做出决定是容易的', options: sdsOptions },
  { id: 117, scaleId: 1002, index: 17, content: '我觉得自己是个有用的人，有人需要我', options: sdsOptions },
  { id: 118, scaleId: 1002, index: 18, content: '我的生活过得很有意思', options: sdsOptions },
  { id: 119, scaleId: 1002, index: 19, content: '我认为如果我死了别人会生活得好些', options: sdsOptions },
  { id: 120, scaleId: 1002, index: 20, content: '平常感兴趣的事我仍然照样感兴趣', options: sdsOptions },
]

const sasOptions = [
  { label: '没有或很少时间', value: 1 },
  { label: '小部分时间', value: 2 },
  { label: '相当多时间', value: 3 },
  { label: '绝大部分或全部时间', value: 4 },
]

/** SAS 模拟题目 */
export const mockSasQuestions: Question[] = [
  { id: 201, scaleId: 1003, index: 1, content: '我觉得比平常容易紧张和着急', options: sasOptions },
  { id: 202, scaleId: 1003, index: 2, content: '我无缘无故地感到害怕', options: sasOptions },
  { id: 203, scaleId: 1003, index: 3, content: '我容易心里烦乱或觉得惊恐', options: sasOptions },
  { id: 204, scaleId: 1003, index: 4, content: '我觉得我可能将要发疯', options: sasOptions },
  { id: 205, scaleId: 1003, index: 5, content: '我觉得一切都很好，也不会发生什么不幸', options: sasOptions },
  { id: 206, scaleId: 1003, index: 6, content: '我手脚发抖打颤', options: sasOptions },
  { id: 207, scaleId: 1003, index: 7, content: '我因为头痛、颈痛和背痛而苦恼', options: sasOptions },
  { id: 208, scaleId: 1003, index: 8, content: '我感觉容易衰弱和疲乏', options: sasOptions },
  { id: 209, scaleId: 1003, index: 9, content: '我觉得心平气和，并且容易安静坐着', options: sasOptions },
  { id: 210, scaleId: 1003, index: 10, content: '我觉得心跳得很快', options: sasOptions },
  { id: 211, scaleId: 1003, index: 11, content: '我因为一阵阵头晕而苦恼', options: sasOptions },
  { id: 212, scaleId: 1003, index: 12, content: '我有晕倒发作或觉得要晕倒似的', options: sasOptions },
  { id: 213, scaleId: 1003, index: 13, content: '我呼气吸气都感到很容易', options: sasOptions },
  { id: 214, scaleId: 1003, index: 14, content: '我手脚麻木和刺痛', options: sasOptions },
  { id: 215, scaleId: 1003, index: 15, content: '我因为胃痛和消化不良而苦恼', options: sasOptions },
  { id: 216, scaleId: 1003, index: 16, content: '我常常要小便', options: sasOptions },
  { id: 217, scaleId: 1003, index: 17, content: '我的手常常是干燥温暖的', options: sasOptions },
  { id: 218, scaleId: 1003, index: 18, content: '我脸红发热', options: sasOptions },
  { id: 219, scaleId: 1003, index: 19, content: '我容易入睡并且一夜睡得很好', options: sasOptions },
  { id: 220, scaleId: 1003, index: 20, content: '我做噩梦', options: sasOptions },
]

/** 根据量表ID获取题目 */
export function getQuestionsByScaleId(scaleId: number): Question[] {
  switch (scaleId) {
    case 1001: return mockScl90Questions
    case 1002: return mockSdsQuestions
    case 1003: return mockSasQuestions
    default: return []
  }
}
