import { fetchDashboardData } from './dataMockup'
import type { DashboardPayload } from '@/types/dashboard'

/**
 * Единственное место, которое знает про источник данных.
 * Для реального API замените тело функции на:
 *
 *   const response = await fetch('/api/dashboard')
 *   if (!response.ok) throw new Error(`HTTP ${response.status}`)
 *   return (await response.json()) as DashboardPayload
 */
export async function getDashboardData(): Promise<DashboardPayload> {
  return (await fetchDashboardData()) as DashboardPayload
}
