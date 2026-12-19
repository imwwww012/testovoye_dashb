<script setup lang="ts">
import { computed } from 'vue'
import { NButton } from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import { useScenarioStore } from '@/stores/scenarioStore'
import { formatPercent } from '@/utils/format'

const calc = useCalcStore()
const scenario = useScenarioStore()

const statusStyle = computed(() => ({
  color: calc.status.color,
  backgroundColor: calc.status.background,
  borderColor: `${calc.status.color}33`,
}))

function openRecommendation() {
  scenario.recommendationOpen = true
}
</script>

<template>
  <header class="topbar">
    <div class="topbar__inner">
      <div class="brand" :title="calc.meta?.periodLabel">
        <span class="brand__company">{{ calc.meta?.company }}</span>
        <span class="brand__sep">·</span>
        <span class="brand__title">{{ calc.meta?.title }}</span>
      </div>

      <div class="topbar__metrics">
        <span class="status-badge" :style="statusStyle">{{ calc.status.label }}</span>
        <span class="topbar__metric">В смену: <b>{{ calc.managersPerShift }}</b></span>
        <span class="topbar__metric">Нагрузка: <b>{{ formatPercent(calc.workloadPercent) }}</b></span>
        <span class="topbar__metric topbar__metric--staff">
          Штат: <b>{{ calc.baseStaff }}</b> → <b>{{ calc.staffWithReserve }}</b> с резервом
        </span>
      </div>

      <NButton type="primary" class="topbar__cta" @click="openRecommendation">
        Показать рекомендацию
      </NButton>
    </div>
  </header>
</template>
