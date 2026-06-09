import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TestResult } from '@/types'

const LATEST_RESULT_KEY = 'latestResult'

export const useTestStore = defineStore('test', () => {
  /** 最近一次测评结果（用于结果页和报告页传递） */
  const latestResult = ref<TestResult | null>(null)

  function setResult(result: TestResult) {
    latestResult.value = result
    localStorage.setItem(LATEST_RESULT_KEY, JSON.stringify(result))
  }

  function clearResult() {
    latestResult.value = null
    localStorage.removeItem(LATEST_RESULT_KEY)
  }

  function restoreResult() {
    const saved = localStorage.getItem(LATEST_RESULT_KEY)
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
