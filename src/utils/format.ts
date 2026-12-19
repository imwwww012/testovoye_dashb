const numberFormatter = (maximumFractionDigits: number) =>
  new Intl.NumberFormat('ru-RU', { maximumFractionDigits })

export function formatNumber(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return '—'
  return numberFormatter(maximumFractionDigits).format(value)
}

export function formatPercent(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return '—'
  return `${numberFormatter(maximumFractionDigits).format(value)}%`
}

export function formatSignedPercent(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return '—'
  const formatted = numberFormatter(maximumFractionDigits).format(Math.abs(value))
  return `${value > 0 ? '+' : value < 0 ? '−' : ''}${formatted}%`
}

export function formatSignedNumber(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return '—'
  const formatted = numberFormatter(maximumFractionDigits).format(Math.abs(value))
  return `${value > 0 ? '+' : value < 0 ? '−' : ''}${formatted}`
}

export function formatMultiplier(value: number, maximumFractionDigits = 1): string {
  if (!Number.isFinite(value)) return '—'
  return `${numberFormatter(maximumFractionDigits).format(value)}×`
}

/** 520 → «8 ч 40 мин», 45 → «45 мин», 420 → «7 ч». */
export function formatMinutes(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return '—'
  const rounded = Math.round(totalMinutes)
  const hours = Math.floor(rounded / 60)
  const minutes = rounded % 60

  if (hours === 0) return `${minutes} мин`
  if (minutes === 0) return `${hours} ч`
  return `${hours} ч ${minutes} мин`
}

/** 5 → «5/2», остальные варианты → «6 смен в неделю». */
export function formatSchedule(shifts: number): string {
  if (shifts === 5) return '5/2'
  return `${shifts} смен в неделю`
}

export function formatScheduleShort(shifts: number): string {
  if (shifts === 5) return '5/2'
  return `${shifts} смен/нед`
}

function pluralize(count: number, one: string, few: string, many: string): string {
  const mod10 = Math.abs(count) % 10
  const mod100 = Math.abs(count) % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

/** 1 → «1 день», 2 → «2 дня», 5 → «5 дней». */
export function formatDays(count: number): string {
  if (!Number.isFinite(count)) return '—'
  return `${count} ${pluralize(count, 'день', 'дня', 'дней')}`
}
