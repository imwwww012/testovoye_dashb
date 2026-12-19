<script setup lang="ts">
import { NCard } from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import { formatDays, formatMultiplier, formatNumber } from '@/utils/format'

const calc = useCalcStore()
</script>

<template>
  <NCard class="card grid-12 hybrid-card" :bordered="false">
    <div class="card__head card__head--compact">
      <div class="card__title-wrap">
        <h2 class="card__title">Почему гибрид</h2>
        <span class="card__sub">пик запуска против базового потока</span>
      </div>
    </div>

    <div class="hybrid">
      <div class="hybrid__metric">
        <b>{{ formatMultiplier(calc.peakToLastPeriod) }}</b>
        <span>пик к последнему периоду</span>
      </div>

      <div class="hybrid__body">
        <p>
          Пик запуска — <b>{{ formatNumber(calc.launch?.maxContactsPerDay ?? 0) }}</b> контактов в
          день против <b>{{ formatNumber(calc.lastPeriod?.warmPerDay ?? 0) }}</b> тёплых за
          {{ calc.lastPeriod?.label.toLowerCase() }}. К среднему дню это
          {{ formatMultiplier(calc.peakVsAverage) }}.
        </p>
        <p>
          Ядро команды закрывает базовый поток, а аутсорс остаётся временным резервом на
          {{ formatDays(calc.launch?.peakDurationDays ?? 0) }} пика — без постоянного раздувания штата.
        </p>
      </div>

      <div class="hybrid__tags">
        <div class="hybrid-tag">
          <span>Горячих в пик</span>
          <b>{{ formatNumber(calc.launch?.peakHotPerDay ?? 0) }}/день</b>
        </div>
        <div class="hybrid-tag">
          <span>Длительность пика</span>
          <b>{{ formatDays(calc.launch?.peakDurationDays ?? 0) }}</b>
        </div>
        <div class="hybrid-tag">
          <span>Средний поток</span>
          <b>{{ formatNumber(calc.launch?.avgContactsPerDay ?? 0) }}/день</b>
        </div>
      </div>
    </div>
  </NCard>
</template>
