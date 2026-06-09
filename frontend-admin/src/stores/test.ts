import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TestResult } from '@/types'

export const useTestStore = defineStore('test', () => {
  /** 最近一次测评结果（用于结果页和报告页传递） */
  const latestResult = ref<TestResult | null>(null)

  function setResult(result: TestResult) {
    latestResult.value = result
  }

  function clearResult() {
    latestResult.value = null
  }

  return { latestResult, setResult, clearResult }
})
