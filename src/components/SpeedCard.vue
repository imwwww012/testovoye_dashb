<script setup lang="ts">
import { computed } from 'vue'
import { NCard } from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import {
  formatMinutes,
  formatMultiplier,
  formatPercent,
} from '@/utils/format'

const calc = useCalcStore()

const bars = computed(() => {
  const speed = calc.responseSpeed
  if (!speed) return []
  return [
    {
      label: 'Ответ за 15 минут',
      value: speed.answeredIn15MinPercent,
      tone: 'bad',
    },
    {
      label: 'Ответ за 3 часа',
      value: speed.answeredIn3HoursPercent,
      tone: 'warn',
    },
    {
      label: 'Сначала отвечает автоматика',
      value: speed.autoOnlyPercent,
      tone: 'accent',
    },
  ]
})

function barWidth(value: number) {
  return `${Math.max(0, Math.min(100, value))}%`
}
</script>

<template>
  <NCard class="card grid-6 speed-card" :bordered="false">
    <div class="card__head card__head--compact">
      <div class="card__title-wrap">
        <h2 class="card__title">Скорость обработки</h2>
        <span class="card__sub">факт подрядчика</span>
      </div>
    </div>

    <div class="median">
      <div class="median__value">{{ calc.medianFirstTouchLabel }}</div>
      <div class="median__label">медиана первого касания</div>
    </div>

    <div class="speed-bars">
      <div v-for="bar in bars" :key="bar.label" class="speed-bar">
        <div class="speed-bar__head">
          <span>{{ bar.label }}</span>
          <b>{{ formatPercent(bar.value) }}</b>
        </div>
        <div class="speed-bar__track">
          <div
            class="speed-bar__fill"
            :class="`speed-bar__fill--${bar.tone}`"
            :style="{ width: barWidth(bar.value) }"
          />
        </div>
      </div>
    </div>

    <p class="speed-insight">
      Медиана {{ formatMinutes(calc.medianFirstTouchMinutes) }} означает, что половина обращений
      ждёт первого ответа дольше. Для
      <b>{{ formatPercent(calc.responseSpeed?.autoOnlyPercent ?? 0) }}</b>
      сначала отвечает только автоматика. Горячие заявки оплачиваются в
      <b>{{ formatMultiplier(calc.hotVsWarmMultiple) }}</b> чаще тёплых, поэтому скорость
      первого касания — ключевой рычаг.
    </p>
  </NCard>
</template>
