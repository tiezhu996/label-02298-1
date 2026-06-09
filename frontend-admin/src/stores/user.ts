import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types'
import { useTestStore } from './test'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)

  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => userInfo.value?.role === 'admin')

  function setLogin(t: string, user: UserInfo) {
    token.value = t
    userInfo.value = user
    localStorage.setItem('token', t)
    localStorage.setItem('userInfo', JSON.stringify(user))
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    const testStore = useTestStore()
    testStore.clearResult()
  }

  function restoreSession() {
    const saved = localStorage.getItem('userInfo')
    if (saved && token.value) {
      try {
        userInfo.value = JSON.parse(saved)
      } catch {
        logout()
      }
    }
  }

  return { token, userInfo, isLoggedIn, isAdmin, setLogin, logout, restoreSession }
})
