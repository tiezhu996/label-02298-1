<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getTestListApi } from '@/api/testApi'
import type { TestScale } from '@/types'

const router = useRouter()
const scales = ref<TestScale[]>([])
const loading = ref(true)

const categoryMap: Record<string, string> = {
  mental_health: '综合评估',
  depression: '抑郁筛查',
  anxiety: '焦虑筛查',
  creativity: '投射测试',
}

const iconMap: Record<string, string> = {
  mental_health: '📊',
  depression: '🌧️',
  anxiety: '⚡',
  creativity: '🎨',
}

onMounted(async () => {
  try {
    const res = await getTestListApi()
    if (res.code === 200) {
      scales.value = res.data.list
    }
  } finally {
    loading.value = false
  }
})

function startTest(scale: TestScale) {
  if (scale.id === 1004) {
    router.push('/drawing-test')
  } else {
    router.push(`/test/${scale.id}`)
  }
}
</script>

<template>
  <div class="home-page">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          了解自己，是成长的
          <span class="highlight">第一步</span>
        </h1>
        <p class="hero-desc">
          基于专业心理学量表，为您提供科学、全面的心理健康评估服务
        </p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-num">4</span>
            <span class="stat-label">专业量表</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">9</span>
            <span class="stat-label">评估维度</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">AI</span>
            <span class="stat-label">智能分析</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 量表列表 -->
    <section class="scales-section">
      <h2 class="section-title">选择测评量表</h2>
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>加载中...</p>
      </div>
      <div v-else class="scales-grid">
        <div
          v-for="scale in scales"
          :key="scale.id"
          class="scale-card"
          @click="startTest(scale)"
        >
          <div class="card-icon">{{ iconMap[scale.category] || '📋' }}</div>
          <div class="card-body">
            <span class="card-tag">{{ categoryMap[scale.category] || scale.category }}</span>
            <h3 class="card-title">{{ scale.title }}</h3>
            <p class="card-desc">{{ scale.desc }}</p>
            <div class="card-meta">
              <span>⏱ {{ scale.duration }}分钟</span>
              <span>📝 {{ scale.questionsCount }}题</span>
            </div>
          </div>
          <div class="card-arrow">→</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}

.hero {
  text-align: center;
  padding: 60px 0 48px;
}

.hero-title {
  font-size: 42px;
  font-weight: 800;
  line-height: 1.3;
  .highlight {
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.hero-desc {
  color: $color-text-secondary;
  font-size: 17px;
  margin-top: 16px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-top: 40px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  .stat-num {
    font-size: 32px;
    font-weight: 800;
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .stat-label {
    font-size: 13px;
    color: $color-text-secondary;
  }
}

.scales-section {
  margin-top: 24px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 24px;
}

.loading-state {
  text-align: center;
  padding: 60px 0;
  color: $color-text-secondary;
  .spinner {
    width: 36px;
    height: 36px;
    border: 3px solid $color-border;
    border-top-color: $color-primary;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 12px;
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.scales-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.scale-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 28px 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    border-color: rgba($color-primary, 0.3);
    box-shadow: $shadow-hover;
    transform: translateY(-2px);
  }
}

.card-icon {
  font-size: 40px;
  flex-shrink: 0;
}

.card-body {
  flex: 1;
  min-width: 0;
}

.card-tag {
  display: inline-block;
  font-size: 11px;
  color: $color-primary;
  background: rgba($color-primary, 0.1);
  padding: 2px 10px;
  border-radius: 20px;
  margin-bottom: 8px;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 6px;
}

.card-desc {
  font-size: 13px;
  color: $color-text-secondary;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  gap: 16px;
  margin-top: 12px;
  font-size: 12px;
  color: $color-text-secondary;
}

.card-arrow {
  font-size: 20px;
  color: $color-text-secondary;
  flex-shrink: 0;
  transition: transform 0.2s;
  .scale-card:hover & {
    transform: translateX(4px);
    color: $color-primary;
  }
}

@media (max-width: 768px) {
  .hero-title { font-size: 28px; }
  .hero-stats { gap: 32px; }
  .scales-grid { grid-template-columns: 1fr; }
}
</style>
