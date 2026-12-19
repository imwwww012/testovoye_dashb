<script setup lang="ts">
import { NCard, NRadioButton, NRadioGroup } from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import { useScenarioStore } from '@/stores/scenarioStore'
import {
  formatNumber,
  formatSignedNumber,
  formatSignedPercent,
} from '@/utils/format'

const calc = useCalcStore()
const scenario = useScenarioStore()

function deltaClass(value: number | null | undefined) {
  if (value === null || value === undefined || value === 0) return 'delta--flat'
  return value > 0 ? 'delta--up' : 'delta--down'
}

function arrow(value: number | null | undefined) {
  if (value === null || value === undefined || value === 0) return '→'
  return value > 0 ? '↑' : '↓'
}
</script>

<template>
  <section class="kpi-section" aria-label="KPI выбранного периода">
    <div class="section-head">
      <div>
        <h2 class="section-title">Поток выбранного периода</h2>
        <span class="section-sub">{{ calc.selectedPeriod?.label }} · в среднем за день</span>
      </div>
      <NRadioGroup
        v-model:value="scenario.periodId"
        size="small"
        aria-label="Выбор периода"
      >
        <NRadioButton v-for="period in calc.periods" :key="period.id" :value="period.id">
          {{ period.label }}
        </NRadioButton>
      </NRadioGroup>
    </div>

    <div class="kpi-row">
      <NCard class="card kpi-card" :bordered="false">
        <div class="kpi__label">Тёплые контакты</div>
        <div class="kpi__value">
          {{ formatNumber(calc.warmPerDay) }}<span class="kpi__unit">в день</span>
        </div>
        <div class="kpi__foot">
          <span v-if="calc.warmDelta !== null" class="delta" :class="deltaClass(calc.warmDelta)">
            {{ arrow(calc.warmDelta) }} {{ formatSignedNumber(calc.warmDelta) }}
            <span class="delta__pct">{{ formatSignedPercent(calc.warmDeltaPercent ?? 0) }}</span>
          </span>
          <span v-else class="muted">Первый период</span>
          <span class="muted kpi__foot-note">к предыдущему</span>
        </div>
      </NCard>

      <NCard class="card kpi-card" :bordered="false">
        <div class="kpi__label">Горячие заявки</div>
        <div class="kpi__value">
          {{ formatNumber(calc.hotPerDay) }}<span class="kpi__unit">в день</span>
        </div>
        <div class="kpi__foot">
          <span v-if="calc.hotDelta !== null" class="delta" :class="deltaClass(calc.hotDelta)">
            {{ arrow(calc.hotDelta) }} {{ formatSignedNumber(calc.hotDelta) }}
            <span class="delta__pct">{{ formatSignedPercent(calc.hotDeltaPercent ?? 0) }}</span>
          </span>
          <span v-else class="muted">Первый период</span>
          <span class="muted kpi__foot-note">к предыдущему</span>
        </div>
      </NCard>

      <NCard class="card kpi-card" :bordered="false">
        <div class="kpi__label">Тёплых на одну горячую</div>
        <div class="kpi__value">
          {{ formatNumber(calc.warmPerHot, 1) }}<span class="kpi__unit">на 1 заявку</span>
        </div>
        <div class="kpi__foot">
          <span
            v-if="calc.warmPerHotDeltaPercent !== null"
            class="delta"
            :class="deltaClass(calc.warmPerHotDeltaPercent)"
          >
            {{ arrow(calc.warmPerHotDeltaPercent) }}
            {{ formatSignedPercent(calc.warmPerHotDeltaPercent) }}
          </span>
          <span v-else class="muted">Первый период</span>
          <span class="muted kpi__foot-note">к предыдущему</span>
        </div>
      </NCard>

      <NCard class="card kpi-card" :bordered="false">
        <div class="kpi__label">Рост тёплых к первому периоду</div>
        <div class="kpi__value" :class="deltaClass(calc.warmGrowthPercent)">
          {{ formatSignedPercent(calc.warmGrowthPercent) }}
        </div>
        <div class="kpi__foot">
          <span class="muted">горячие</span>
          <span class="delta" :class="deltaClass(calc.hotGrowthPercent)">
            {{ arrow(calc.hotGrowthPercent) }} {{ formatSignedPercent(calc.hotGrowthPercent) }}
          </span>
          <span class="muted kpi__foot-note">к первому</span>
        </div>
      </NCard>
    </div>
  </section>
</template>
