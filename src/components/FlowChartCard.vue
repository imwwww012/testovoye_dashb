<script setup lang="ts">
import { computed } from 'vue'
import { NCard } from 'naive-ui'
import type { ChartData, ChartOptions } from 'chart.js'
import ChartCanvas from './ChartCanvas.vue'
import { useCalcStore } from '@/stores/calcStore'
import { formatNumber } from '@/utils/format'

const calc = useCalcStore()

const chartData = computed<ChartData<'bar' | 'line'>>(() => ({
  labels: calc.periods.map((period) => period.label),
  datasets: [
    {
      type: 'bar',
      label: 'Тёплые контакты',
      data: calc.periods.map((period) => period.warmPerDay),
      backgroundColor: calc.periods.map((_, index) =>
        index === calc.selectedPeriodIndex ? '#1F3A68' : '#C6D2E4',
      ),
      hoverBackgroundColor: calc.periods.map((_, index) =>
        index === calc.selectedPeriodIndex ? '#1F3A68' : '#AEBDD5',
      ),
      borderRadius: 5,
      maxBarThickness: 48,
      yAxisID: 'y',
      order: 2,
    },
    {
      type: 'line',
      label: 'Горячие заявки',
      data: calc.periods.map((period) => period.hotPerDay),
      borderColor: '#E07A3F',
      backgroundColor: '#E07A3F',
      borderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBorderWidth: 2,
      pointBackgroundColor: '#fff',
      tension: 0.35,
      yAxisID: 'y1',
      order: 1,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'bar' | 'line'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  layout: { padding: { top: 4 } },
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: {
        usePointStyle: true,
        pointStyle: 'rectRounded',
        boxWidth: 9,
        boxHeight: 9,
        padding: 14,
        color: '#5B6678',
        font: { size: 11 },
      },
    },
    tooltip: {
      backgroundColor: '#172033',
      padding: 10,
      titleFont: { size: 12 },
      bodyFont: { size: 12 },
      boxPadding: 4,
      callbacks: {
        label: (context) =>
          `${context.dataset.label}: ${formatNumber(Number(context.parsed.y))}`,
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: '#6B7688', font: { size: 11 } },
    },
    y: {
      beginAtZero: true,
      position: 'left',
      grid: { color: '#EDF0F6' },
      border: { display: false },
      ticks: { color: '#8A94A6', precision: 0, font: { size: 10 } },
      title: {
        display: true,
        text: 'Тёплые, в день',
        color: '#8A94A6',
        font: { size: 10 },
      },
    },
    y1: {
      beginAtZero: true,
      position: 'right',
      grid: { display: false },
      border: { display: false },
      ticks: { color: '#E07A3F', precision: 0, font: { size: 10 } },
      title: {
        display: true,
        text: 'Горячие, в день',
        color: '#E07A3F',
        font: { size: 10 },
      },
    },
  },
}))
</script>

<template>
  <NCard class="card grid-8" :bordered="false">
    <div class="card__head card__head--compact">
      <div class="card__title-wrap">
        <h2 class="card__title">Динамика потока</h2>
        <span class="card__sub">контакты в день · выбранный период подсвечен</span>
      </div>
      <span class="chip">{{ calc.selectedPeriod?.label }}</span>
    </div>
    <ChartCanvas
      type="bar"
      :data="chartData"
      :options="chartOptions"
      description="График динамики тёплых контактов и горячих заявок по периодам"
    />
  </NCard>
</template>
