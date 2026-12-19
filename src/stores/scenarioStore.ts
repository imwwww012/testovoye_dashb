import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DashboardPayload } from '@/types/dashboard'

export const useScenarioStore = defineStore('scenario', () => {
  const periodId = ref('')
  const funnelType = ref('')
  const managersPerShift = ref(0)
  const schedule = ref(0)
  const reservePercent = ref(0)
  const recommendationOpen = ref(false)

  /** Значения по умолчанию берутся из payload после успешной загрузки. */
  function initFromPayload(payload: DashboardPayload) {
    const lastPeriod = payload.periods[payload.periods.length - 1]
    const firstFunnelKey = Object.keys(payload.funnels)[0] ?? ''

    periodId.value = lastPeriod?.id ?? ''
    funnelType.value = payload.funnels.hot ? 'hot' : firstFunnelKey
    managersPerShift.value = payload.assumptions.defaultManagersPerShift
    schedule.value = payload.assumptions.defaultSchedule
    reservePercent.value = payload.assumptions.defaultReserve
    recommendationOpen.value = false
  }

  return {
    periodId,
    funnelType,
    managersPerShift,
    schedule,
    reservePercent,
    recommendationOpen,
    initFromPayload,
  }
})
