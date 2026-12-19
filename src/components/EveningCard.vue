<script setup lang="ts">
import { computed } from 'vue'
import { NCard } from 'naive-ui'
import type { ChartData, ChartOptions } from 'chart.js'
import ChartCanvas from './ChartCanvas.vue'
import { useCalcStore } from '@/stores/calcStore'
import { formatNumber, formatPercent } from '@/utils/format'

const calc = useCalcStore()

const chartData = computed<ChartData<'doughnut'>>(() => ({
  labels: ['Вечернее окно', 'Остальной день'],
  datasets: [
    {
      data: [calc.eveningSharePercent, calc.daytimeSharePercent],
      backgroundColor: ['#1F3A68', '#DCE3EE'],
      hoverBackgroundColor: ['#274A80', '#CBD5E5'],
      borderWidth: 0,
      hoverOffset: 4,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'doughnut'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  cutout: '72%',
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#172033',
      padding: 10,
      titleFont: { size: 12 },
      bodyFont: { size: 12 },
      callbacks: {
        label: (context) => `${context.label}: ${formatPercent(Number(context.parsed))}`,
      },
    },
  },
}))
</script>

<template>
  <NCard class="card grid-4 evening-card" :bordered="false">
    <div class="card__head card__head--compact">
      <div class="card__title-wrap">
        <h2 class="card__title">Когда приходит поток</h2>
        <span class="card__sub">окно {{ calc.timing?.eveningWindow }}</span>
      </div>
    </div>

    <div class="donut-wrap">
      <ChartCanvas
        type="doughnut"
        :data="chartData"
        :options="chartOptions"
        description="Доля вечернего потока и остального дня"
      />
      <div class="donut-center">
        <b>{{ formatPercent(calc.eveningSharePercent) }}</b>
        <span>вечером</span>
      </div>
    </div>

    <div class="evening-legend">
      <span class="legend-dot legend-dot--accent" />
      <span>Вечер {{ calc.timing?.eveningWindow }}</span>
      <b>{{ formatPercent(calc.eveningSharePercent) }}</b>
    </div>
    <div class="evening-legend">
      <span class="legend-dot legend-dot--muted" />
      <span>Остальной день</span>
      <b>{{ formatPercent(calc.daytimeSharePercent) }}</b>
    </div>

    <div class="mini-stats">
      <div class="mini-stat">
        <span>Средний поток</span>
        <b>{{ formatNumber(calc.launch?.avgContactsPerDay ?? 0) }}</b>
      </div>
      <div class="mini-stat">
        <span>Пик запуска</span>
        <b>{{ formatNumber(calc.launch?.maxContactsPerDay ?? 0) }}</b>
      </div>
      <div class="mini-stat">
        <span>Горячих в пик</span>
        <b>{{ formatNumber(calc.launch?.peakHotPerDay ?? 0) }}</b>
      </div>
      <div class="mini-stat">
        <span>Рабочих дней</span>
        <b>{{ calc.meta?.workDaysPerWeek }}/нед</b>
      </div>
    </div>
  </NCard>
</template>
