/**
 * «Серверная» база демо-данных дашборда.
 * Все цифры вымышлены. Чтобы проверить универсальность интерфейса,
 * достаточно изменить значения ниже — компоненты пересчитаются сами.
 */

export const dashboardPayload = {
  meta: {
    company: 'NovaSkill',
    title: 'Отдел продаж',
    periodLabel: 'июнь–август 2026',
    workDaysPerWeek: 7,
  },
  assumptions: {
    hoursNeededPerDay: 48, // полезной работы в день при текущем потоке
    usefulHoursPerShift: 7, // полезных часов на менеджера за смену
    scheduleOptions: [5, 6], // смен в неделю на человека
    defaultSchedule: 5,
    reserveOptions: [10, 20, 30], // резерв на отпуска, болезни, пики, %
    defaultReserve: 20,
    statusThresholds: { deficitAbove: 100, balanceFrom: 85 }, // нагрузка, %
    sliderRange: { min: 4, max: 14 },
    defaultManagersPerShift: 7,
  },
  periods: [
    { id: 'june', label: 'Июнь', warmPerDay: 92, hotPerDay: 9 },
    { id: 'july', label: 'Июль', warmPerDay: 127, hotPerDay: 14 },
    { id: 'august', label: 'Август', warmPerDay: 176, hotPerDay: 18 },
  ],
  launch: {
    avgContactsPerDay: 420,
    maxContactsPerDay: 690,
    peakHotPerDay: 86,
    peakDurationDays: 2,
  },
  timing: {
    eveningSharePercent: 64,
    eveningWindow: '18:30–22:30',
  },
  contractor: {
    staff: 12,
    avgPerShift: 9.2,
    callAttemptsPerManager: 96,
    messagesPerManager: 118,
    phoneMinutesPerDay: 128,
    activeHoursPerManager: 6.2,
  },
  responseSpeed: {
    medianFirstTouchMinutes: 520, // 8 ч 40 мин
    answeredIn15MinPercent: 6,
    answeredIn3HoursPercent: 34,
    autoOnlyPercent: 65, // сначала отвечает только автоматика
  },
  funnels: {
    warm: {
      label: 'Тёплые контакты',
      stages: [
        { id: 'dialog', label: 'Начали диалог', per100: 64 },
        { id: 'order', label: 'Оформили заказ или внесли деньги', per100: 18 },
        { id: 'paid', label: 'Полностью оплатили за 14 дней', per100: 7 },
      ],
    },
    hot: {
      label: 'Горячие заявки',
      stages: [
        { id: 'dialog', label: 'Начали диалог', per100: 82 },
        { id: 'order', label: 'Оформили заказ или внесли деньги', per100: 61 },
        { id: 'paid', label: 'Полностью оплатили за 14 дней', per100: 43 },
      ],
    },
  },
  recommendation: {
    badge: 'Переходить поэтапно',
    verdict: 'Переходить на собственный отдел: да, поэтапно (гибридная модель)',
    steps: [
      'Собрать ядро команды по расчёту штата с резервом.',
      'Усилить смены в вечернем окне, куда приходит основной поток.',
      'Цель первого касания горячих заявок: 15 минут.',
      'На дни пика запуска оставить аутсорс как внешний резерв, затем снижать его долю.',
      'Отслеживать KPI: медиана первого касания, доля ответов за 15 минут, конверсия горячих заявок в оплату.',
    ],
  },
}

/**
 * Имитация сетевого запроса: 700–900 мс и глубокая копия payload.
 * `?error=1` в адресе заставляет запрос упасть (проверка состояния ошибки).
 */
export function fetchDashboardData() {
  const delay = 700 + Math.round(Math.random() * 200)

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const params = new URLSearchParams(window.location.search)
      if (params.get('error') === '1') {
        reject(new Error('Сервер вернул ошибку 503. Данные дашборда недоступны.'))
        return
      }
      resolve(structuredClone(dashboardPayload))
    }, delay)
  })
}
