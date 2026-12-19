export interface DashboardMeta {
  company: string
  title: string
  periodLabel: string
  workDaysPerWeek: number
}

export interface StatusThresholds {
  deficitAbove: number
  balanceFrom: number
}

export interface SliderRange {
  min: number
  max: number
}

export interface DashboardAssumptions {
  hoursNeededPerDay: number
  usefulHoursPerShift: number
  scheduleOptions: number[]
  defaultSchedule: number
  reserveOptions: number[]
  defaultReserve: number
  statusThresholds: StatusThresholds
  sliderRange: SliderRange
  defaultManagersPerShift: number
}

export interface DashboardPeriod {
  id: string
  label: string
  warmPerDay: number
  hotPerDay: number
}

export interface LaunchInfo {
  avgContactsPerDay: number
  maxContactsPerDay: number
  peakHotPerDay: number
  peakDurationDays: number
}

export interface TimingInfo {
  eveningSharePercent: number
  eveningWindow: string
}

export interface ContractorInfo {
  staff: number
  avgPerShift: number
  callAttemptsPerManager: number
  messagesPerManager: number
  phoneMinutesPerDay: number
  activeHoursPerManager: number
}

export interface ResponseSpeedInfo {
  medianFirstTouchMinutes: number
  answeredIn15MinPercent: number
  answeredIn3HoursPercent: number
  autoOnlyPercent: number
}

export interface FunnelStage {
  id: string
  label: string
  per100: number
}

export interface FunnelInfo {
  label: string
  stages: FunnelStage[]
}

export type FunnelMap = Record<string, FunnelInfo>

export interface RecommendationInfo {
  badge: string
  verdict: string
  steps: string[]
}

export interface DashboardPayload {
  meta: DashboardMeta
  assumptions: DashboardAssumptions
  periods: DashboardPeriod[]
  launch: LaunchInfo
  timing: TimingInfo
  contractor: ContractorInfo
  responseSpeed: ResponseSpeedInfo
  funnels: FunnelMap
  recommendation: RecommendationInfo
}

export type ScenarioStatusKey = 'deficit' | 'balance' | 'reserve'
