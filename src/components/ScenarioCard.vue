<script setup lang="ts">
import { computed, onMounted, ref, type ComponentPublicInstance } from 'vue'
import {
  NButton,
  NCard,
  NProgress,
  NRadioButton,
  NRadioGroup,
  NSlider,
} from 'naive-ui'
import { useCalcStore } from '@/stores/calcStore'
import { useScenarioStore } from '@/stores/scenarioStore'
import { formatNumber, formatPercent, formatSchedule } from '@/utils/format'

const calc = useCalcStore()
const scenario = useScenarioStore()

const sliderMin = computed(() => calc.assumptions?.sliderRange.min ?? 0)
const sliderMax = computed(() => calc.assumptions?.sliderRange.max ?? 0)
const scheduleOptions = computed(() => calc.assumptions?.scheduleOptions ?? [])
const reserveOptions = computed(() => calc.assumptions?.reserveOptions ?? [])

const statusStyle = computed(() => ({
  color: calc.status.color,
  backgroundColor: calc.status.background,
  borderColor: `${calc.status.color}33`,
}))

const barPercentage = computed(() => Math.min(100, calc.workloadPercent))

const sliderRef = ref<ComponentPublicInstance | null>(null)

onMounted(() => {
  const root = sliderRef.value?.$el as HTMLElement | undefined
  root
    ?.querySelector<HTMLElement>('[role="slider"]')
    ?.setAttribute('aria-label', 'Менеджеров в смену')
})

function decrease() {
  scenario.managersPerShift = Math.max(sliderMin.value, scenario.managersPerShift - 1)
}

function increase() {
  scenario.managersPerShift = Math.min(sliderMax.value, scenario.managersPerShift + 1)
}
</script>

<template>
  <NCard class="card scenario-card" :bordered="false">
    <div class="card__head">
      <div class="card__title-wrap">
        <h2 class="card__title">Сценарий</h2>
        <span class="card__sub">собственный отдел · {{ calc.meta?.periodLabel }}</span>
      </div>
      <span class="badge-soft">{{ calc.recommendation?.badge }}</span>
    </div>

    <div class="scenario__body">
      <div class="scenario__controls">
        <div class="control">
          <div class="control__label">
            <span>Менеджеров в смену</span>
            <span class="control__value">{{ scenario.managersPerShift }}</span>
          </div>
          <div class="slider-row">
            <NButton
              class="slider-btn"
              size="small"
              secondary
              aria-label="Уменьшить число менеджеров в смене"
              :disabled="scenario.managersPerShift <= sliderMin"
              @click="decrease"
            >
              −
            </NButton>
            <NSlider
              ref="sliderRef"
              v-model:value="scenario.managersPerShift"
              class="scenario-slider"
              :min="sliderMin"
              :max="sliderMax"
              :step="1"
              :tooltip="false"
              aria-label="Менеджеров в смену"
            />
            <NButton
              class="slider-btn"
              size="small"
              secondary
              aria-label="Увеличить число менеджеров в смене"
              :disabled="scenario.managersPerShift >= sliderMax"
              @click="increase"
            >
              +
            </NButton>
          </div>
          <div class="control__hint">
            Потребность по часам: {{ calc.requiredPerShift }} в смену
          </div>
        </div>

        <div class="control-row">
          <div class="control">
            <div class="control__label"><span>График</span></div>
            <NRadioGroup
              v-model:value="scenario.schedule"
              size="small"
              aria-label="График работы"
            >
              <NRadioButton
                v-for="option in scheduleOptions"
                :key="option"
                :value="option"
              >
                {{ formatSchedule(option) }}
              </NRadioButton>
            </NRadioGroup>
          </div>

          <div class="control">
            <div class="control__label"><span>Резерв</span></div>
            <NRadioGroup
              v-model:value="scenario.reservePercent"
              size="small"
              aria-label="Резерв на отпуска и пики"
            >
              <NRadioButton
                v-for="option in reserveOptions"
                :key="option"
                :value="option"
              >
                {{ option }}%
              </NRadioButton>
            </NRadioGroup>
          </div>
        </div>
      </div>

      <div class="scenario__results">
        <div class="load-block">
          <div class="load-block__top">
            <span class="label">Нагрузка</span>
            <span class="status-badge" :style="statusStyle">{{ calc.status.label }}</span>
          </div>
          <div class="load-block__value" :style="{ color: calc.status.color }">
            {{ formatPercent(calc.workloadPercent) }}
          </div>
          <NProgress
            type="line"
            :percentage="barPercentage"
            :color="calc.status.color"
            :height="8"
            :border-radius="4"
            :show-indicator="false"
          />
          <div class="load-block__hint">
            {{ calc.managersPerShift }} чел. × {{ calc.assumptions?.usefulHoursPerShift }} ч =
            {{ formatNumber(calc.managersPerShift * (calc.assumptions?.usefulHoursPerShift ?? 0), 1) }} ч
            против {{ calc.assumptions?.hoursNeededPerDay }} ч потребности
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat">
            <span class="stat__label">Часов на менеджера</span>
            <b class="stat__value">{{ formatNumber(calc.hoursPerManager, 1) }} ч</b>
          </div>
          <div class="stat">
            <span class="stat__label">Базовый штат</span>
            <b class="stat__value">{{ calc.baseStaff }}</b>
          </div>
          <div class="stat">
            <span class="stat__label">С резервом {{ scenario.reservePercent }}%</span>
            <b class="stat__value">{{ calc.staffWithReserve }}</b>
          </div>
          <div class="stat">
            <span class="stat__label">Человеко-смен / нед</span>
            <b class="stat__value">{{ calc.manShiftsPerWeek }}</b>
          </div>
        </div>

        <div class="contractor-note">
          У подрядчика сейчас: <b>{{ calc.contractor?.staff }}</b> в штате,
          <b>{{ formatNumber(calc.contractor?.avgPerShift ?? 0, 1) }}</b> в смену
        </div>
      </div>
    </div>
  </NCard>
</template>
