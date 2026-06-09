<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTestQuestionsApi, submitTestApi } from '@/api/testApi'
import { useTestStore } from '@/stores/test'
import type { Question } from '@/types'

const route = useRoute()
const router = useRouter()
const testStore = useTestStore()

const scaleId = Number(route.params.scaleId)
const questions = ref<Question[]>([])
const answers = ref<Record<number, number>>({})
const currentIndex = ref(0)
const loading = ref(true)
const submitting = ref(false)
const startTime = Date.now()

const currentQuestion = computed(() => questions.value[currentIndex.value] || null)
const progress = computed(() => {
  if (!questions.value.length) return 0
  return Math.round((Object.keys(answers.value).length / questions.value.length) * 100)
})
const isFirst = computed(() => currentIndex.value === 0)
const isLast = computed(() => currentIndex.value === questions.value.length - 1)
const allAnswered = computed(() => Object.keys(answers.value).length === questions.value.length)

let autoNextTimer: ReturnType<typeof setTimeout> | null = null

onMounted(async () => {
  try {
    const res = await getTestQuestionsApi(scaleId)
    if (res.code === 200 && res.data.length > 0) {
      questions.value = res.data
    } else {
      ElMessage.error('暂无题目数据')
      router.push('/')
    }
  } finally {
    loading.value = false
  }
})

function selectOption(questionId: number, value: number) {
  answers.value[questionId] = value
  // 清除之前的自动跳转定时器，防止快速点击时竞态
  if (autoNextTimer) {
    clearTimeout(autoNextTimer)
    autoNextTimer = null
  }
  // 自动跳转下一题
  if (!isLast.value) {
    autoNextTimer = setTimeout(() => {
      if (currentIndex.value < questions.value.length - 1) {
        currentIndex.value++
      }
      autoNextTimer = null
    }, 300)
  }
}

function goTo(index: number) {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer)
    autoNextTimer = null
  }
  currentIndex.value = Math.max(0, Math.min(index, questions.value.length - 1))
}

function goPrev() {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer)
    autoNextTimer = null
  }
  if (currentIndex.value > 0) currentIndex.value--
}

function goNext() {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer)
    autoNextTimer = null
  }
  if (currentIndex.value < questions.value.length - 1) currentIndex.value++
}

async function handleSubmit() {
  if (!allAnswered.value) {
    ElMessage.warning('请完成所有题目后再提交')
    return
  }
  try {
    await ElMessageBox.confirm('确认提交测评结果？提交后不可修改。', '提交确认', {
      confirmButtonText: '确认提交',
      cancelButtonText: '再检查一下',
    })
  } catch {
    return
  }

  submitting.value = true
  try {
    const answerList = Object.entries(answers.value).map(([qId, val]) => ({
      questionId: Number(qId),
      value: val,
    }))
    const duration = Math.round((Date.now() - startTime) / 1000)
    const res = await submitTestApi({ scaleId, answers: answerList, duration })
    if (res.code === 200) {
      testStore.setResult(res.data)
      ElMessage.success('提交成功')
      router.push('/result')
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="test-page">
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>加载题目中...</p>
    </div>

    <template v-else-if="questions.length && currentQuestion">
      <!-- 进度条 -->
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <div class="progress-info">
        <span>第 {{ currentIndex + 1 }} / {{ questions.length }} 题</span>
        <span>已完成 {{ progress }}%</span>
      </div>

      <!-- 题目卡片 -->
      <div class="question-card">
        <div class="question-header">
          <span v-if="currentQuestion.category" class="q-category">{{ currentQuestion.category }}</span>
          <span class="q-index">Q{{ currentQuestion.index }}</span>
        </div>
        <h2 class="question-content">{{ currentQuestion.content }}</h2>
        <div class="options">
          <button
            v-for="opt in currentQuestion.options"
            :key="opt.value"
            :class="['option-btn', { selected: answers[currentQuestion.id] === opt.value }]"
            @click="selectOption(currentQuestion.id, opt.value)"
          >
            <span class="opt-radio">
              <span v-if="answers[currentQuestion.id] === opt.value" class="opt-dot"></span>
            </span>
            <span class="opt-label">{{ opt.label }}</span>
          </button>
        </div>
      </div>

      <!-- 导航按钮 -->
      <div class="nav-buttons">
        <button class="nav-btn" :disabled="isFirst" @click="goPrev">上一题</button>
        <button v-if="!isLast" class="nav-btn primary" :disabled="!answers[currentQuestion?.id]" @click="goNext">下一题</button>
        <button v-else class="nav-btn submit" :disabled="!allAnswered || submitting" @click="handleSubmit">
          {{ submitting ? '提交中...' : '提交测评' }}
        </button>
      </div>

      <!-- 题目导航 -->
      <div class="question-nav">
        <button
          v-for="(q, i) in questions"
          :key="q.id"
          :class="['nav-dot', { answered: answers[q.id] !== undefined, current: i === currentIndex }]"
          @click="goTo(i)"
        >
          {{ i + 1 }}
        </button>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.test-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px 24px 80px;
}

.loading-state {
  text-align: center;
  padding: 80px 0;
  color: $color-text-secondary;
  .spinner {
    width: 36px; height: 36px;
    border: 3px solid $color-border;
    border-top-color: $color-primary;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 12px;
  }
}
@keyframes spin { to { transform: rotate(360deg); } }

.progress-bar {
  height: 4px;
  background: rgba(255,255,255,0.06);
  border-radius: 2px;
  overflow: hidden;
  .progress-fill {
    height: 100%;
    background: $gradient-primary;
    border-radius: 2px;
    transition: width 0.4s ease;
  }
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: $color-text-secondary;
  margin: 12px 0 28px;
}

.question-card {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 36px 32px;
}

.question-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  .q-category {
    font-size: 12px;
    color: $color-primary;
    background: rgba($color-primary, 0.1);
    padding: 2px 10px;
    border-radius: 20px;
  }
  .q-index {
    font-size: 13px;
    color: $color-text-secondary;
  }
}

.question-content {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 28px;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-btn {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  background: rgba(255,255,255,0.03);
  border: 1px solid $color-border;
  border-radius: $radius-md;
  color: $color-text;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
  &:hover {
    border-color: rgba($color-primary, 0.3);
    background: rgba($color-primary, 0.05);
  }
  &.selected {
    border-color: $color-primary;
    background: rgba($color-primary, 0.1);
  }
}

.opt-radio {
  width: 20px; height: 20px;
  border: 2px solid $color-border;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color 0.2s;
  .option-btn.selected & { border-color: $color-primary; }
}

.opt-dot {
  width: 10px; height: 10px;
  background: $color-primary;
  border-radius: 50%;
}

.nav-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 32px;
}

.nav-btn {
  padding: 12px 32px;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  background: transparent;
  color: $color-text;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover:not(:disabled) { border-color: $color-primary; color: $color-primary; }
  &:disabled { opacity: 0.3; cursor: not-allowed; }
  &.primary, &.submit {
    background: $gradient-primary;
    border: none;
    color: $color-bg-deep;
    font-weight: 600;
    &:hover:not(:disabled) { opacity: 0.9; color: $color-bg-deep; }
  }
}

.question-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 32px;
  justify-content: center;
}

.nav-dot {
  width: 32px; height: 32px;
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  background: transparent;
  color: $color-text-secondary;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  &.answered {
    background: rgba($color-primary, 0.15);
    border-color: rgba($color-primary, 0.3);
    color: $color-primary;
  }
  &.current {
    border-color: $color-primary;
    box-shadow: 0 0 0 2px rgba($color-primary, 0.2);
  }
}

@media (max-width: 768px) {
  .question-card { padding: 24px 20px; }
  .question-content { font-size: 17px; }
}
</style>
