<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTestStore } from '@/stores/test'

const router = useRouter()
const testStore = useTestStore()
const result = testStore.latestResult
const animatedScore = ref(0)

const levelColorMap: Record<string, string> = {
  '正常': '#00D1B2',
  '轻度': '#79FFEF',
  '中度': '#E6A23C',
  '重度': '#F56C6C',
}

onMounted(() => {
  if (!result) {
    router.push('/')
    return
  }
  // 分数动画
  const target = result.totalScore
  const step = Math.ceil(target / 40)
  const timer = setInterval(() => {
    animatedScore.value += step
    if (animatedScore.value >= target) {
      animatedScore.value = target
      clearInterval(timer)
    }
  }, 30)
})
</script>

<template>
  <div class="result-page" v-if="result">
    <div class="result-card">
      <div class="check-icon">✅</div>
      <h1 class="title">测评完成</h1>
      <p class="subtitle">{{ result.scaleTitle }}</p>

      <div class="score-display">
        <span class="score-num" :style="{ color: levelColorMap[result.level] || '#00D1B2' }">
          {{ animatedScore }}
        </span>
        <span class="score-max">/ {{ result.maxScore }}</span>
      </div>

      <div class="level-badge" :style="{ background: levelColorMap[result.level] || '#00D1B2' }">
        {{ result.level }}
      </div>

      <p class="level-desc">{{ result.levelDesc }}</p>

      <!-- 维度概览 -->
      <div v-if="result.dimensions.length" class="dimensions">
        <h3>维度概览</h3>
        <div class="dim-list">
          <div v-for="dim in result.dimensions" :key="dim.name" class="dim-item">
            <div class="dim-header">
              <span class="dim-name">{{ dim.name }}</span>
              <span class="dim-score">{{ dim.score }}/{{ dim.maxScore }}</span>
            </div>
            <div class="dim-bar">
              <div
                class="dim-fill"
                :style="{
                  width: (dim.score / dim.maxScore * 100) + '%',
                  background: levelColorMap[dim.level] || '#00D1B2'
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div class="actions">
        <button class="btn-primary" @click="router.push('/report')">查看详细报告</button>
        <button class="btn-outline" @click="router.push('/')">返回首页</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.result-page {
  max-width: 640px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}

.result-card {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  padding: 48px 40px;
  text-align: center;
}

.check-icon { font-size: 56px; margin-bottom: 16px; }

.title {
  font-size: 28px;
  font-weight: 800;
  background: $gradient-primary;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  color: $color-text-secondary;
  font-size: 15px;
  margin-top: 8px;
}

.score-display {
  margin: 32px 0 16px;
  .score-num {
    font-size: 64px;
    font-weight: 800;
  }
  .score-max {
    font-size: 20px;
    color: $color-text-secondary;
    margin-left: 4px;
  }
}

.level-badge {
  display: inline-block;
  padding: 6px 24px;
  border-radius: 20px;
  color: $color-bg-deep;
  font-weight: 700;
  font-size: 15px;
}

.level-desc {
  color: $color-text-secondary;
  font-size: 14px;
  line-height: 1.6;
  margin-top: 16px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.dimensions {
  margin-top: 36px;
  text-align: left;
  h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
  }
}

.dim-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dim-header {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 6px;
  .dim-name { color: $color-text; }
  .dim-score { color: $color-text-secondary; }
}

.dim-bar {
  height: 6px;
  background: rgba(255,255,255,0.06);
  border-radius: 3px;
  overflow: hidden;
  .dim-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 1s ease;
  }
}

.actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 36px;
}

.btn-primary {
  padding: 14px 32px;
  background: $gradient-primary;
  border: none;
  border-radius: $radius-md;
  color: $color-bg-deep;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s;
  &:hover { opacity: 0.9; }
}

.btn-outline {
  padding: 14px 32px;
  background: transparent;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  color: $color-text;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { border-color: $color-primary; color: $color-primary; }
}

@media (max-width: 480px) {
  .result-card { padding: 32px 20px; }
  .score-display .score-num { font-size: 48px; }
  .actions { flex-direction: column; }
}
</style>
