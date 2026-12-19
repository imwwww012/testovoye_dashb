<script setup lang="ts">
import { computed } from 'vue'
import { NButton, NModal } from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import { useScenarioStore } from '@/stores/scenarioStore'
import { formatPercent, formatSchedule } from '@/utils/format'

const calc = useCalcStore()
const scenario = useScenarioStore()

const show = computed({
  get: () => scenario.recommendationOpen,
  set: (value: boolean) => {
    scenario.recommendationOpen = value
  },
})

const statusStyle = computed(() => ({ color: calc.status.color }))
</script>

<template>
  <NModal
    v-model:show="show"
    preset="card"
    class="recommendation-modal"
    :bordered="false"
    :mask-closable="true"
  >
    <template #header>
      <div class="modal-header">
        <span class="badge-soft">{{ calc.recommendation?.badge }}</span>
        <h3 class="modal-title">{{ calc.recommendation?.verdict }}</h3>
      </div>
    </template>

    <div class="modal-body">
      <section class="modal-section">
        <h4 class="modal-section__title">Почему</h4>
        <ul class="facts">
          <li v-for="fact in calc.recommendationFacts" :key="fact">{{ fact }}</li>
        </ul>
      </section>

      <section class="modal-section">
        <h4 class="modal-section__title">Цифры текущего сценария</h4>
        <div class="modal-scenario">
          <div class="modal-scenario__item">
            <span>Менеджеров в смену</span>
            <b>{{ calc.managersPerShift }}</b>
          </div>
          <div class="modal-scenario__item">
            <span>Нагрузка</span>
            <b :style="statusStyle">
              {{ formatPercent(calc.workloadPercent) }} · {{ calc.status.label }}
            </b>
          </div>
          <div class="modal-scenario__item">
            <span>График</span>
            <b>{{ formatSchedule(calc.schedule) }}</b>
          </div>
          <div class="modal-scenario__item">
            <span>Резерв</span>
            <b>{{ scenario.reservePercent }}%</b>
          </div>
          <div class="modal-scenario__item">
            <span>Штат</span>
            <b>{{ calc.baseStaff }} → {{ calc.staffWithReserve }} с резервом</b>
          </div>
        </div>
      </section>

      <section class="modal-section">
        <h4 class="modal-section__title">План перехода</h4>
        <ol class="steps">
          <li v-for="step in calc.recommendation?.steps" :key="step">{{ step }}</li>
        </ol>
      </section>
    </div>

    <template #footer>
      <div class="modal-footer">
        <span class="muted">Расчёт обновляется вместе со сценарием</span>
        <NButton type="primary" @click="show = false">Закрыть</NButton>
      </div>
    </template>
  </NModal>
</template>
