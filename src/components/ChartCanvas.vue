<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart, type ChartConfiguration, type ChartType } from 'chart.js'

const props = defineProps<{
  type: ChartType
  data: ChartConfiguration['data']
  options?: ChartConfiguration['options']
  description: string
}>()

const canvas = ref<HTMLCanvasElement | null>(null)
let chart: Chart | null = null

function render() {
  if (!canvas.value) return
  chart?.destroy()
  chart = new Chart(canvas.value, {
    type: props.type,
    data: props.data,
    options: props.options,
  })
}

onMounted(render)

watch(
  () => [props.type, props.data, props.options],
  () => render(),
  { deep: true },
)

onBeforeUnmount(() => {
  chart?.destroy()
  chart = null
})
</script>

<template>
  <div class="chart-box">
    <canvas ref="canvas" role="img" :aria-label="description" />
  </div>
</template>
