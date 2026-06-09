<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { loginApi, registerApi } from '@/api/authApi'

const router = useRouter()
const userStore = useUserStore()

const isLogin = ref(true)
const loading = ref(false)

const loginForm = reactive({ username: '', password: '' })
const registerForm = reactive({ username: '', password: '', nickname: '', email: '' })

async function handleLogin() {
  if (!loginForm.username || !loginForm.password) {
    ElMessage.warning('请填写用户名和密码')
    return
  }
  loading.value = true
  try {
    const res = await loginApi(loginForm)
    if (res.code === 200) {
      userStore.setLogin(res.data.token, res.data.userInfo)
      ElMessage.success('登录成功')
      router.push('/')
    } else {
      ElMessage.error(res.message)
    }
  } finally {
    loading.value = false
  }
}

async function handleRegister() {
  if (!registerForm.username || !registerForm.password || !registerForm.nickname) {
    ElMessage.warning('请填写必要信息')
    return
  }
  loading.value = true
  try {
    const res = await registerApi(registerForm)
    if (res.code === 200) {
      ElMessage.success('注册成功，请登录')
      isLogin.value = true
    } else {
      ElMessage.error(res.message)
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-orb orb-1"></div>
      <div class="bg-orb orb-2"></div>
      <div class="bg-orb orb-3"></div>
    </div>

    <div class="login-card">
      <div class="card-header">
        <span class="brand-icon">🧠</span>
        <h1 class="brand-title">心理健康测评平台</h1>
        <p class="brand-desc">专业 · 科学 · 关怀</p>
      </div>

      <div class="tab-switch">
        <button :class="['tab-btn', { active: isLogin }]" @click="isLogin = true">登录</button>
        <button :class="['tab-btn', { active: !isLogin }]" @click="isLogin = false">注册</button>
      </div>

      <!-- 登录表单 -->
      <form v-if="isLogin" class="form" @submit.prevent="handleLogin">
        <div class="form-item">
          <label>用户名</label>
          <input v-model="loginForm.username" type="text" placeholder="请输入用户名" />
        </div>
        <div class="form-item">
          <label>密码</label>
          <input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </div>
        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? '登录中...' : '登 录' }}
        </button>
      </form>

      <!-- 注册表单 -->
      <form v-else class="form" @submit.prevent="handleRegister">
        <div class="form-item">
          <label>用户名</label>
          <input v-model="registerForm.username" type="text" placeholder="请输入用户名" />
        </div>
        <div class="form-item">
          <label>昵称</label>
          <input v-model="registerForm.nickname" type="text" placeholder="请输入昵称" />
        </div>
        <div class="form-item">
          <label>邮箱</label>
          <input v-model="registerForm.email" type="email" placeholder="请输入邮箱" />
        </div>
        <div class="form-item">
          <label>密码</label>
          <input v-model="registerForm.password" type="password" placeholder="请输入密码" />
        </div>
        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? '注册中...' : '注 册' }}
        </button>
      </form>

    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  inset: 0;
  .bg-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.3;
    animation: float 8s ease-in-out infinite;
  }
  .orb-1 { width: 400px; height: 400px; background: $color-primary; top: -100px; left: -100px; }
  .orb-2 { width: 300px; height: 300px; background: $color-accent; bottom: -50px; right: -50px; animation-delay: 3s; }
  .orb-3 { width: 200px; height: 200px; background: $color-primary-light; top: 50%; left: 60%; animation-delay: 5s; }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, -30px); }
}

.login-card {
  position: relative;
  width: 420px;
  max-width: 90vw;
  background: rgba($color-bg-card, 0.8);
  backdrop-filter: blur(24px);
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  padding: 48px 40px;
  box-shadow: $shadow-card;
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
  .brand-icon { font-size: 48px; display: block; margin-bottom: 12px; }
  .brand-title {
    font-size: 24px;
    font-weight: 700;
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .brand-desc {
    color: $color-text-secondary;
    font-size: 14px;
    margin-top: 8px;
    letter-spacing: 4px;
  }
}

.tab-switch {
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border-radius: $radius-md;
  padding: 4px;
  margin-bottom: 28px;
  .tab-btn {
    flex: 1;
    padding: 10px;
    border: none;
    background: transparent;
    color: $color-text-secondary;
    font-size: 15px;
    cursor: pointer;
    border-radius: $radius-sm;
    transition: all 0.3s;
    &.active {
      background: $gradient-primary;
      color: $color-bg-deep;
      font-weight: 600;
    }
  }
}

.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-item {
  label {
    display: block;
    font-size: 13px;
    color: $color-text-secondary;
    margin-bottom: 8px;
  }
  input {
    width: 100%;
    padding: 12px 16px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid $color-border;
    border-radius: $radius-sm;
    color: $color-text;
    font-size: 15px;
    outline: none;
    transition: border-color 0.3s;
    &:focus {
      border-color: $color-primary;
    }
    &::placeholder {
      color: rgba($color-text-secondary, 0.5);
    }
  }
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: $gradient-primary;
  border: none;
  border-radius: $radius-md;
  color: $color-bg-deep;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
  margin-top: 8px;
  &:hover { opacity: 0.9; }
  &:active { transform: scale(0.98); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
}

.hint {
  text-align: center;
  color: $color-text-secondary;
  font-size: 12px;
  margin-top: 24px;
  opacity: 0.6;
}

@media (max-width: 480px) {
  .login-card { padding: 32px 24px; }
}
</style>
