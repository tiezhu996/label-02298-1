import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useTestStore } from '@/stores/test'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
      meta: { title: '登录', guest: true },
    },
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: '心理测评首页' },
    },
    {
      path: '/test/:scaleId',
      name: 'Test',
      component: () => import('@/views/TestView.vue'),
      meta: { title: '量表测评' },
    },
    {
      path: '/drawing-test',
      name: 'DrawingTest',
      component: () => import('@/views/DrawingTestView.vue'),
      meta: { title: '房树人绘画测试' },
    },
    {
      path: '/result',
      name: 'Result',
      component: () => import('@/views/ResultView.vue'),
      meta: { title: '测评完成' },
    },
    {
      path: '/report',
      name: 'Report',
      component: () => import('@/views/ReportView.vue'),
      meta: { title: '个人报告' },
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { title: '管理员大屏', admin: true },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  const testStore = useTestStore()
  userStore.restoreSession()
  testStore.restoreResult()

  if (to.meta.guest) {
    return next()
  }
  if (!userStore.isLoggedIn && to.name !== 'Login') {
    return next({ name: 'Login' })
  }
  if (to.meta.admin && !userStore.isAdmin) {
    return next({ name: 'Home' })
  }
  next()
})

export default router
