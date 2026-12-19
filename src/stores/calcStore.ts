import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useDataStore } from './dataStore'
import { useScenarioStore } from './scenarioStore'
import type {
  FunnelInfo,
  FunnelStage,
  ScenarioStatusKey,
} from '@/types/dashboard'
import {
  formatDays,
  formatMinutes,
  formatMultiplier,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/utils/format'

export interface StatusInfo {
  key: ScenarioStatusKey
  label: string
  color: string
  background: string
}

export interface FunnelConversion {
  fromLabel: string
  toLabel: string
  percent: number
}

function growthPercent(current: number, base: number): number {
  if (!base) return 0
  return (current / base - 1) * 100
}

function findPaidStage(funnel: FunnelInfo | undefined): FunnelStage | undefined {
  if (!funnel || funnel.stages.length === 0) return undefined
  return funnel.stages.find((stage) => stage.id === 'paid') ?? funnel.stages[funnel.stages.length - 1]
}

export const useCalcStore = defineStore('calc', () => {
  const dataStore = useDataStore()
  const scenario = useScenarioStore()

  const payload = computed(() => dataStore.data)
  const meta = computed(() => payload.value?.meta)
  const assumptions = computed(() => payload.value?.assumptions)
  const launch = computed(() => payload.value?.launch)
  const timing = computed(() => payload.value?.timing)
  const contractor = computed(() => payload.value?.contractor)
  const responseSpeed = computed(() => payload.value?.responseSpeed)
  const recommendation = computed(() => payload.value?.recommendation)

  const periods = computed(() => payload.value?.periods ?? [])
  const firstPeriod = computed(() => periods.value[0])
  const lastPeriod = computed(() => periods.value[periods.value.length - 1])

  const selectedPeriodIndex = computed(() => {
    const index = periods.value.findIndex((period) => period.id === scenario.periodId)
    return index >= 0 ? index : periods.value.length - 1
  })
  const selectedPeriod = computed(() => periods.value[selectedPeriodIndex.value])
  const previousPeriod = computed(() =>
    selectedPeriodIndex.value > 0 ? periods.value[selectedPeriodIndex.value - 1] : undefined,
  )

  const warmPerDay = computed(() => selectedPeriod.value?.warmPerDay ?? 0)
  const hotPerDay = computed(() => selectedPeriod.value?.hotPerDay ?? 0)
  const warmPerHot = computed(() =>
    hotPerDay.value > 0 ? warmPerDay.value / hotPerDay.value : 0,
  )
  const previousWarmPerHot = computed(() => {
    const previous = previousPeriod.value
    if (!previous || previous.hotPerDay <= 0) return 0
    return previous.warmPerDay / previous.hotPerDay
  })
  const warmPerHotDeltaPercent = computed<number | null>(() =>
    previousWarmPerHot.value > 0
      ? growthPercent(warmPerHot.value, previousWarmPerHot.value)
      : null,
  )

  const warmGrowthPercent = computed(() =>
    growthPercent(warmPerDay.value, firstPeriod.value?.warmPerDay ?? 0),
  )
  const hotGrowthPercent = computed(() =>
    growthPercent(hotPerDay.value, firstPeriod.value?.hotPerDay ?? 0),
  )

  const totalWarmGrowthPercent = computed(() =>
    growthPercent(lastPeriod.value?.warmPerDay ?? 0, firstPeriod.value?.warmPerDay ?? 0),
  )
  const totalHotGrowthPercent = computed(() =>
    growthPercent(lastPeriod.value?.hotPerDay ?? 0, firstPeriod.value?.hotPerDay ?? 0),
  )

  const warmDelta = computed<number | null>(() =>
    previousPeriod.value ? warmPerDay.value - previousPeriod.value.warmPerDay : null,
  )
  const hotDelta = computed<number | null>(() =>
    previousPeriod.value ? hotPerDay.value - previousPeriod.value.hotPerDay : null,
  )
  const warmDeltaPercent = computed<number | null>(() =>
    previousPeriod.value
      ? growthPercent(warmPerDay.value, previousPeriod.value.warmPerDay)
      : null,
  )
  const hotDeltaPercent = computed<number | null>(() =>
    previousPeriod.value
      ? growthPercent(hotPerDay.value, previousPeriod.value.hotPerDay)
      : null,
  )

  const managersPerShift = computed(() => scenario.managersPerShift)
  const schedule = computed(() => scenario.schedule)
  const reservePercent = computed(() => scenario.reservePercent)

  const workloadPercent = computed(() => {
    const current = assumptions.value
    if (!current || managersPerShift.value <= 0) return 0
    return (
      (current.hoursNeededPerDay / (managersPerShift.value * current.usefulHoursPerShift)) * 100
    )
  })

  const status = computed<StatusInfo>(() => {
    const thresholds = assumptions.value?.statusThresholds
    if (!thresholds) {
      return { key: 'reserve', label: 'Резерв', color: '#2F9E6E', background: '#E8F7F0' }
    }
    if (workloadPercent.value > thresholds.deficitAbove) {
      return { key: 'deficit', label: 'Дефицит', color: '#C93F3F', background: '#FDECEC' }
    }
    if (workloadPercent.value >= thresholds.balanceFrom) {
      return { key: 'balance', label: 'Баланс', color: '#A97600', background: '#FFF6DE' }
    }
    return { key: 'reserve', label: 'Резерв', color: '#2F9E6E', background: '#E8F7F0' }
  })

  const requiredPerShift = computed(() => {
    const current = assumptions.value
    if (!current) return 0
    return Math.ceil(current.hoursNeededPerDay / current.usefulHoursPerShift)
  })

  const hoursPerManager = computed(() => {
    const current = assumptions.value
    if (!current || managersPerShift.value <= 0) return 0
    return current.hoursNeededPerDay / managersPerShift.value
  })

  const manShiftsPerWeek = computed(
    () => managersPerShift.value * (meta.value?.workDaysPerWeek ?? 0),
  )

  const baseStaff = computed(() => {
    if (schedule.value <= 0) return 0
    return Math.ceil(manShiftsPerWeek.value / schedule.value)
  })

  const staffWithReserve = computed(() =>
    Math.ceil(baseStaff.value * (1 + reservePercent.value / 100)),
  )

  const contractorCapacityHours = computed(() => {
    const current = contractor.value
    if (!current) return 0
    return current.avgPerShift * current.activeHoursPerManager
  })

  const contractorCapacityPercent = computed(() => {
    const needed = assumptions.value?.hoursNeededPerDay
    if (!needed) return 0
    return (contractorCapacityHours.value / needed) * 100
  })

  const contractorShiftGap = computed(
    () => managersPerShift.value - (contractor.value?.avgPerShift ?? 0),
  )

  const eveningSharePercent = computed(() => timing.value?.eveningSharePercent ?? 0)
  const daytimeSharePercent = computed(() => 100 - eveningSharePercent.value)

  const peakToLastPeriod = computed(() => {
    const current = launch.value
    const lastWarm = lastPeriod.value?.warmPerDay
    if (!current || !lastWarm) return 0
    return current.maxContactsPerDay / lastWarm
  })

  const peakVsAverage = computed(() => {
    const current = launch.value
    if (!current || !current.avgContactsPerDay) return 0
    return current.maxContactsPerDay / current.avgContactsPerDay
  })

  const funnelKeys = computed(() => Object.keys(payload.value?.funnels ?? {}))

  const funnelOptions = computed(() =>
    Object.entries(payload.value?.funnels ?? {}).map(([key, funnel]) => ({
      key,
      label: funnel.label,
    })),
  )

  const selectedFunnel = computed<FunnelInfo | undefined>(() => {
    const funnels = payload.value?.funnels
    if (!funnels) return undefined
    return funnels[scenario.funnelType] ?? funnels[funnelKeys.value[0] ?? '']
  })

  const funnelStages = computed(() => selectedFunnel.value?.stages ?? [])

  const funnelConversions = computed<FunnelConversion[]>(() => {
    const stages = funnelStages.value
    return stages.slice(1).map((stage, index) => {
      const previous = stages[index]
      return {
        fromLabel: previous.label,
        toLabel: stage.label,
        percent: previous.per100 > 0 ? (stage.per100 / previous.per100) * 100 : 0,
      }
    })
  })

  const paidWarmPer100 = computed(
    () => findPaidStage(payload.value?.funnels.warm)?.per100 ?? 0,
  )
  const paidHotPer100 = computed(
    () => findPaidStage(payload.value?.funnels.hot)?.per100 ?? 0,
  )
  const hotVsWarmMultiple = computed(() =>
    paidWarmPer100.value > 0 ? paidHotPer100.value / paidWarmPer100.value : 0,
  )

  const medianFirstTouchMinutes = computed(
    () => responseSpeed.value?.medianFirstTouchMinutes ?? 0,
  )
  const medianFirstTouchLabel = computed(() => formatMinutes(medianFirstTouchMinutes.value))

  const recommendationFacts = computed<string[]>(() => {
    const current = payload.value
    if (!current) return []

    const facts: string[] = []
    const first = firstPeriod.value
    const last = lastPeriod.value

    if (first && last) {
      facts.push(
        `Тёплый поток вырос с ${formatNumber(first.warmPerDay)} до ${formatNumber(last.warmPerDay)} контактов в день (${formatSignedPercent(totalWarmGrowthPercent.value)}), горячий — с ${formatNumber(first.hotPerDay)} до ${formatNumber(last.hotPerDay)} (${formatSignedPercent(totalHotGrowthPercent.value)}).`,
      )
    }

    facts.push(
      `Доля вечернего потока — ${formatPercent(current.timing.eveningSharePercent)}, окно ${current.timing.eveningWindow}.`,
    )

    facts.push(
      `Медиана первого касания у подрядчика — ${formatMinutes(current.responseSpeed.medianFirstTouchMinutes)}; за 15 минут отвечают ${formatPercent(current.responseSpeed.answeredIn15MinPercent)} обращений.`,
    )

    if (paidWarmPer100.value > 0) {
      facts.push(
        `Горячие заявки доходят до оплаты в ${formatMultiplier(hotVsWarmMultiple.value)} чаще тёплых: ${formatNumber(paidHotPer100.value)} против ${formatNumber(paidWarmPer100.value)} на 100 контактов.`,
      )
    }

    facts.push(
      `Пик запуска — ${formatNumber(current.launch.maxContactsPerDay)} контактов в день, это ${formatMultiplier(peakToLastPeriod.value)} к тёплому потоку последнего периода; пик длится ${formatDays(current.launch.peakDurationDays)}.`,
    )

    facts.push(
      `Текущий сценарий: ${managersPerShift.value} в смену, нагрузка ${formatPercent(workloadPercent.value)} (${status.value.label.toLowerCase()}), штат ${baseStaff.value} → ${staffWithReserve.value} с резервом ${reservePercent.value}%.`,
    )

    return facts
  })

  return {
    meta,
    assumptions,
    launch,
    timing,
    contractor,
    responseSpeed,
    recommendation,
    periods,
    firstPeriod,
    lastPeriod,
    selectedPeriodIndex,
    selectedPeriod,
    previousPeriod,
    warmPerDay,
    hotPerDay,
    warmPerHot,
    previousWarmPerHot,
    warmPerHotDeltaPercent,
    warmGrowthPercent,
    hotGrowthPercent,
    totalWarmGrowthPercent,
    totalHotGrowthPercent,
    warmDelta,
    hotDelta,
    warmDeltaPercent,
    hotDeltaPercent,
    managersPerShift,
    schedule,
    reservePercent,
    workloadPercent,
    status,
    requiredPerShift,
    hoursPerManager,
    manShiftsPerWeek,
    baseStaff,
    staffWithReserve,
    contractorCapacityHours,
    contractorCapacityPercent,
    contractorShiftGap,
    eveningSharePercent,
    daytimeSharePercent,
    peakToLastPeriod,
    peakVsAverage,
    funnelKeys,
    funnelOptions,
    selectedFunnel,
    funnelStages,
    funnelConversions,
    paidWarmPer100,
    paidHotPer100,
    hotVsWarmMultiple,
    medianFirstTouchMinutes,
    medianFirstTouchLabel,
    recommendationFacts,
  }
})
