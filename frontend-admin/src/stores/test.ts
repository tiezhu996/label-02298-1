import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TestResult } from '@/types'

const STORAGE_KEY = 'latestResult'

function loadFromStorage(): TestResult | null {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return null
  try {
    return JSON.parse(saved) as TestResult
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export const useTestStore = defineStore('test', () => {
  /** 最近一次测评结果（用于结果页和报告页传递，刷新后仍可恢复） */
  const latestResult = ref<TestResult | null>(loadFromStorage())

  function setResult(result: TestResult) {
    latestResult.value = result
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result))
  }

  function clearResult() {
    latestResult.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  function restoreSession() {
    latestResult.value = loadFromStorage()
  }

  return { latestResult, setResult, clearResult, restoreSession }
})
