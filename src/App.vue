<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import {
  NButton,
  NConfigProvider,
  NResult,
  type GlobalThemeOverrides,
  dateRuRU,
  ruRU,
} from 'naive-ui'
import TopBar from '@/components/TopBar.vue'
import TopBarSkeleton from '@/components/TopBarSkeleton.vue'
import DashboardSkeleton from '@/components/DashboardSkeleton.vue'
import ScenarioCard from '@/components/ScenarioCard.vue'
import KpiRow from '@/components/KpiRow.vue'
import FlowChartCard from '@/components/FlowChartCard.vue'
import EveningCard from '@/components/EveningCard.vue'
import FunnelCard from '@/components/FunnelCard.vue'
import SpeedCard from '@/components/SpeedCard.vue'
import ContractorCard from '@/components/ContractorCard.vue'
import WhyHybridCard from '@/components/WhyHybridCard.vue'
import RecommendationModal from '@/components/RecommendationModal.vue'
import { useDataStore } from '@/stores/dataStore'
import { useScenarioStore } from '@/stores/scenarioStore'

const dataStore = useDataStore()
const scenario = useScenarioStore()

const isLoading = computed(
  () => dataStore.status === 'loading' || dataStore.status === 'idle',
)
const isSuccess = computed(() => dataStore.status === 'success')

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#1F3A68',
    primaryColorHover: '#2A4C82',
    primaryColorPressed: '#162C50',
    primaryColorSuppl: '#2A4C82',
    borderRadius: '10px',
    borderRadiusSmall: '8px',
    fontFamily:
      "'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
    textColorBase: '#172033',
    bodyColor: '#F4F6FA',
  },
  Card: {
    borderRadius: '12px',
    color: '#FFFFFF',
    borderColor: '#E4E8F0',
  },
  Button: {
    borderRadiusMedium: '8px',
    fontWeight: '600',
  },
  Radio: {
    buttonColor: '#F1F4F9',
    buttonTextColor: '#5B6678',
    buttonColorActive: '#1F3A68',
    buttonTextColorActive: '#FFFFFF',
    buttonBorderColorActive: '#1F3A68',
  },
  Slider: {
    fillColor: '#1F3A68',
    fillColorHover: '#1F3A68',
    handleColor: '#1F3A68',
    railColor: '#E4E8F0',
  },
  Progress: {
    railColor: '#EDF0F6',
  },
}

async function loadDashboard() {
  await dataStore.load()
  if (dataStore.status === 'success' && dataStore.data) {
    scenario.initFromPayload(dataStore.data)
  }
}

/**
 * Кнопка «Повторить» в демо снимает тестовый флаг `?error=1`,
 * чтобы после экрана ошибки можно было вернуться к успешной загрузке.
 */
async function retryLoad() {
  const url = new URL(window.location.href)
  if (url.searchParams.has('error')) {
    url.searchParams.delete('error')
    window.history.replaceState({}, '', url)
  }
  await loadDashboard()
}

watch(
  () => dataStore.data,
  (payload) => {
    if (payload) {
      document.title = `${payload.meta.company}: ${payload.meta.title.toLowerCase()}`
    }
  },
  { immediate: true },
)

onMounted(loadDashboard)
</script>

<template>
  <NConfigProvider
    :theme-overrides="themeOverrides"
    :locale="ruRU"
    :date-locale="dateRuRU"
  >
    <div class="app-shell">
      <TopBar v-if="isSuccess" />
      <TopBarSkeleton v-else-if="isLoading" />

      <main class="page">
        <template v-if="isSuccess">
          <ScenarioCard />
          <KpiRow />
          <div class="grid">
            <FlowChartCard />
            <EveningCard />
            <FunnelCard />
            <SpeedCard />
            <ContractorCard />
            <WhyHybridCard />
          </div>
        </template>

        <DashboardSkeleton v-else-if="isLoading" />

        <div v-else-if="dataStore.status === 'error'" class="error-wrap">
          <NResult
            status="error"
            title="Не удалось загрузить данные"
            :description="dataStore.error ?? 'Неизвестная ошибка'"
          >
            <template #footer>
              <NButton type="primary" @click="retryLoad">Повторить</NButton>
            </template>
          </NResult>
        </div>
      </main>

      <RecommendationModal v-if="isSuccess" />
    </div>
  </NConfigProvider>
</template>
