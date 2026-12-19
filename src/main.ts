import { createApp } from 'vue'
import { createPinia } from 'pinia'
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  DoughnutController,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js'
import App from './App.vue'
import './styles.css'

Chart.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  BarController,
  LineController,
  DoughnutController,
  Tooltip,
  Legend,
)

Chart.defaults.font.family =
  "'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"
Chart.defaults.font.size = 11
Chart.defaults.color = '#6B7688'

createApp(App).use(createPinia()).mount('#app')
