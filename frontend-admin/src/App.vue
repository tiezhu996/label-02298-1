<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useTestStore } from '@/stores/test'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const testStore = useTestStore()

const showNav = computed(() => route.name !== 'Login' && route.name !== 'Dashboard')

function handleLogout() {
  userStore.logout()
  // 退出登录时同步清空本次测评结果缓存，避免下个用户看到他人结果
  testStore.clearResult()
  router.push('/login')
}
</script>

<template>
  <div class="app-container">
    <!-- 顶部导航 -->
    <header v-if="showNav" class="app-header">
      <div class="header-inner">
        <div class="logo" @click="router.push('/')">
          <span class="logo-icon">🧠</span>
          <span class="logo-text">心理健康测评平台</span>
        </div>
        <nav class="nav-links">
          <router-link to="/" class="nav-item">首页</router-link>
          <router-link v-if="userStore.isAdmin" to="/dashboard" class="nav-item">管理大屏</router-link>
        </nav>
        <div class="user-area">
          <span class="user-name">{{ userStore.userInfo?.nickname || '用户' }}</span>
          <el-button text class="logout-btn" @click="handleLogout">退出</el-button>
        </div>
      </div>
    </header>

    <!-- 页面内容 -->
    <main :class="['app-main', { 'no-nav': !showNav }]">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.app-container {
  min-height: 100vh;
}

.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba($color-bg-deep, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid $color-border;
}

.header-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  .logo-icon { font-size: 28px; }
  .logo-text {
    font-size: 18px;
    font-weight: 700;
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.nav-links {
  display: flex;
  gap: 32px;
}

.nav-item {
  color: $color-text-secondary;
  font-size: 15px;
  transition: color 0.2s;
  &:hover, &.router-link-active {
    color: $color-primary;
  }
}

.user-area {
  display: flex;
  align-items: center;
  gap: 12px;
  .user-name {
    color: $color-text-secondary;
    font-size: 14px;
  }
  .logout-btn {
    color: $color-text-secondary !important;
    &:hover { color: $color-danger !important; }
  }
}

.app-main {
  padding-top: 64px;
  min-height: 100vh;
  &.no-nav { padding-top: 0; }
}

@media (max-width: 768px) {
  .header-inner { padding: 0 16px; }
  .nav-links { gap: 16px; }
  .logo-text { font-size: 15px; }
}
</style>
