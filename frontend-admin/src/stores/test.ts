import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TestResult } from '@/types'

const STORAGE_KEY = 'latestTestResult'

export const useTestStore = defineStore('test', () => {
  /** 最近一次测评结果（用于结果页和报告页传递） */
  const latestResult = ref<TestResult | null>(null)

  function setResult(result: TestResult) {
    latestResult.value = result
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result))
  }

  function clearResult() {
    latestResult.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  function restoreResult() {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        latestResult.value = JSON.parse(saved)
      } catch {
        clearResult()
      }
    }
  }

  return { latestResult, setResult, clearResult, restoreResult }
})
