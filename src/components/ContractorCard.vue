<script setup lang="ts">
import { computed } from 'vue'
import { NCard } from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import { useScenarioStore } from '@/stores/scenarioStore'
import {
  formatNumber,
  formatPercent,
  formatScheduleShort,
  formatSignedNumber,
} from '@/utils/format'

const calc = useCalcStore()
const scenario = useScenarioStore()

const rows = computed(() => {
  const current = calc.contractor
  if (!current) return []
  return [
    { label: 'В штате', value: formatNumber(current.staff) },
    { label: 'В смену, среднее', value: formatNumber(current.avgPerShift, 1) },
    { label: 'Звонков на менеджера', value: formatNumber(current.callAttemptsPerManager) },
    { label: 'Сообщений на менеджера', value: formatNumber(current.messagesPerManager) },
    { label: 'Телефонных минут в день', value: formatNumber(current.phoneMinutesPerDay) },
    {
      label: 'Активных часов на менеджера',
      value: `${formatNumber(current.activeHoursPerManager, 1)} ч`,
    },
  ]
})

const capacityPercent = computed(() => Math.min(100, calc.contractorCapacityPercent))
const coverageTone = computed(() =>
  calc.contractorCapacityPercent >= 100 ? 'ok' : 'bad',
)
</script>

<template>
  <NCard class="card grid-12 contractor-card" :bordered="false">
    <div class="card__head card__head--compact">
      <div class="card__title-wrap">
        <h2 class="card__title">Подрядчик сейчас</h2>
        <span class="card__sub">фактические показатели внешней команды</span>
      </div>
      <span class="chip">{{ calc.contractor?.staff }} человек в штате</span>
    </div>

    <div class="contractor-grid">
      <div class="contractor-table-wrap">
        <table class="contractor-table">
          <thead>
            <tr>
              <th>Показатель</th>
              <th>Значение</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.label">
              <td>{{ row.label }}</td>
              <td>{{ row.value }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="capacity-block">
        <div class="capacity-block__label">Мощность в часах</div>
        <div class="capacity-block__value">
          {{ formatNumber(calc.contractorCapacityHours, 1) }} <small>ч / день</small>
        </div>
        <div class="capacity-block__compare">
          против {{ formatNumber(calc.assumptions?.hoursNeededPerDay ?? 0) }} ч потребности
        </div>
        <div class="capacity-track">
          <div
            class="capacity-fill"
            :class="`capacity-fill--${coverageTone}`"
            :style="{ width: `${capacityPercent}%` }"
          />
        </div>
        <div class="capacity-block__coverage">
          Покрытие <b>{{ formatPercent(calc.contractorCapacityPercent, 1) }}</b>
        </div>
        <div class="capacity-block__formula">
          {{ formatNumber(calc.contractor?.avgPerShift ?? 0, 1) }} в смену ×
          {{ formatNumber(calc.contractor?.activeHoursPerManager ?? 0, 1) }} активных часов
        </div>
      </div>

      <div class="scenario-compare">
        <div class="scenario-compare__label">Ваш сценарий</div>
        <div class="scenario-compare__value">
          {{ calc.managersPerShift }} <small>в смену</small>
        </div>
        <div class="scenario-compare__row">
          <span>Штат</span>
          <b>{{ calc.baseStaff }} → {{ calc.staffWithReserve }}</b>
        </div>
        <div class="scenario-compare__row">
          <span>График</span>
          <b>{{ formatScheduleShort(calc.schedule) }}</b>
        </div>
        <div class="scenario-compare__row">
          <span>Резерв</span>
          <b>{{ scenario.reservePercent }}%</b>
        </div>
        <div class="scenario-compare__gap">
          {{ formatSignedNumber(calc.contractorShiftGap, 1) }} к подрядчику в смену
        </div>
      </div>
    </div>
  </NCard>
</template>
