<script setup lang="ts">
import { computed } from 'vue'
import { NCard, NRadioButton, NRadioGroup } from 'naive-ui'
import type { ChartData, ChartOptions } from 'chart.js'
import ChartCanvas from './ChartCanvas.vue'
import { useCalcStore } from '@/stores/calcStore'
import { useScenarioStore } from '@/stores/scenarioStore'
import { formatMultiplier, formatNumber, formatPercent } from '@/utils/format'

const calc = useCalcStore()
const scenario = useScenarioStore()

const palette = ['#1F3A68', '#3D5E94', '#6D89B8', '#9FB3D1', '#C9D5E6']

function truncateLabel(label: string, max = 22) {
  return label.length > max ? `${label.slice(0, max - 1)}…` : label
}

const chartData = computed<ChartData<'bar'>>(() => ({
  labels: calc.funnelStages.map((stage) => truncateLabel(stage.label)),
  datasets: [
    {
      label: 'На 100 контактов',
      data: calc.funnelStages.map((stage) => stage.per100),
      backgroundColor: calc.funnelStages.map((_, index) => palette[index % palette.length]),
      borderRadius: 5,
      maxBarThickness: 26,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'bar'>>(() => {
  const values = calc.funnelStages.map((stage) => stage.per100)
  const maxValue = values.length ? Math.max(...values) : 0

  return {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    layout: { padding: { right: 8 } },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#172033',
        padding: 10,
        titleFont: { size: 12 },
        bodyFont: { size: 12 },
        callbacks: {
          title: (items) =>
            calc.funnelStages[items[0]?.dataIndex ?? 0]?.label ?? '',
          label: (context) => `${formatNumber(Number(context.parsed.x))} из 100`,
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        suggestedMax: maxValue * 1.2,
        grid: { color: '#EDF0F6' },
        border: { display: false },
        ticks: { color: '#8A94A6', precision: 0, font: { size: 10 } },
      },
      y: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#5B6678', font: { size: 11 } },
      },
    },
  }
})
</script>

<template>
  <NCard class="card grid-6" :bordered="false">
    <div class="card__head card__head--compact">
      <div class="card__title-wrap">
        <h2 class="card__title">Воронка</h2>
        <span class="card__sub">конверсия на 100 контактов</span>
      </div>
      <NRadioGroup v-model:value="scenario.funnelType" size="small" aria-label="Тип воронки">
        <NRadioButton
          v-for="option in calc.funnelOptions"
          :key="option.key"
          :value="option.key"
        >
          {{ option.label }}
        </NRadioButton>
      </NRadioGroup>
    </div>

    <ChartCanvas
      class="funnel-chart"
      type="bar"
      :data="chartData"
      :options="chartOptions"
      :description="`Воронка: ${calc.selectedFunnel?.label ?? ''}`"
    />

    <div class="conversion-list">
      <div
        v-for="conversion in calc.funnelConversions"
        :key="`${conversion.fromLabel}-${conversion.toLabel}`"
        class="conversion"
      >
        <span class="conversion__path">
          {{ conversion.fromLabel }} <span class="conversion__arrow">→</span>
          {{ conversion.toLabel }}
        </span>
        <b>{{ formatPercent(conversion.percent) }}</b>
      </div>
    </div>

    <div class="funnel-multiple">
      <div class="funnel-multiple__figures">
        <div>
          <span class="label">Горячие → оплата</span>
          <b>{{ formatNumber(calc.paidHotPer100) }}<small> / 100</small></b>
        </div>
        <div>
          <span class="label">Тёплые → оплата</span>
          <b>{{ formatNumber(calc.paidWarmPer100) }}<small> / 100</small></b>
        </div>
      </div>
      <div class="funnel-multiple__ratio">
        <b>{{ formatMultiplier(calc.hotVsWarmMultiple) }}</b>
        <span>кратность горячих к тёплым</span>
      </div>
    </div>
  </NCard>
</template>
