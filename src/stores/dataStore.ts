import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getDashboardData } from '@/api/client'
import type { DashboardPayload } from '@/types/dashboard'

export type DataStatus = 'idle' | 'loading' | 'success' | 'error'

export const useDataStore = defineStore('data', () => {
  const status = ref<DataStatus>('idle')
  const data = ref<DashboardPayload | null>(null)
  const error = ref<string | null>(null)
  let requestId = 0

  async function load() {
    const currentRequest = ++requestId
    status.value = 'loading'
    error.value = null

    try {
      const payload = await getDashboardData()
      if (currentRequest !== requestId) return
      data.value = payload
      status.value = 'success'
    } catch (cause) {
      if (currentRequest !== requestId) return
      data.value = null
      error.value = cause instanceof Error ? cause.message : 'Не удалось загрузить данные дашборда.'
      status.value = 'error'
    }
  }

  return { status, data, error, load }
})
