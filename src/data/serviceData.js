const STORAGE_KEY = 'vu-chapel-services-v1'

const demoServices = [
  {
    id: 'SVC-009',
    title: 'Sunday Chapel Service',
    serviceType: 'Sunday Service',
    date: '2026-12-06',
    attendanceStartTime: '07:00',
    attendanceEndTime: '08:00',
    venue: 'University Chapel',
    status: 'Scheduled',
  },
  {
    id: 'SVC-010',
    title: 'Second Chapel Service',
    serviceType: 'Sunday Service',
    date: '2026-12-06',
    attendanceStartTime: '08:20',
    attendanceEndTime: '09:20',
    venue: 'University Chapel',
    status: 'Scheduled',
  },
]

export function getWeekday(date) {
  if (!date) return ''

  return new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
    weekday: 'long',
  })
}

export function inferServiceType(date) {
  const day = new Date(`${date}T12:00:00`).getDay()

  if (day === 0) return 'Sunday Service'
  if (day >= 1 && day <= 5) return 'Midweek Service'

  return 'Special Event'
}

function normalizeService(service) {
  const cleanedService = { ...service }

  delete cleanedService.serviceStartTime
  delete cleanedService.serviceEndTime
  delete cleanedService.midweekServiceNumber

  if (!cleanedService.serviceType) {
    cleanedService.serviceType = inferServiceType(cleanedService.date)
  }

  return cleanedService
}

export function getServices() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (stored) {
      const parsed = JSON.parse(stored)

      return Array.isArray(parsed)
        ? parsed.map(normalizeService)
        : demoServices
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoServices))
    return demoServices
  } catch {
    return demoServices
  }
}

export function saveServices(services) {
  const normalizedServices = services.map(normalizeService)

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalizedServices),
  )

  window.dispatchEvent(new Event('vu-chapel-services-updated'))
}

export function subscribeToServices(callback) {
  window.addEventListener('vu-chapel-services-updated', callback)
  window.addEventListener('storage', callback)

  return () => {
    window.removeEventListener('vu-chapel-services-updated', callback)
    window.removeEventListener('storage', callback)
  }
}

function getAttendanceDateTime(service, time) {
  return new Date(`${service.date}T${time}:00`)
}

export function getAttendanceSessionState(service, now = new Date()) {
  if (service.status !== 'Scheduled') return 'closed'

  const opensAt = getAttendanceDateTime(
    service,
    service.attendanceStartTime,
  )
  const closesAt = getAttendanceDateTime(
    service,
    service.attendanceEndTime,
  )

  if (now >= opensAt && now < closesAt) return 'open'
  if (now < opensAt) return 'upcoming'

  return 'closed'
}

export function getCurrentAttendanceSession(services, now = new Date()) {
  const scheduledServices = services
    .filter((service) => service.status === 'Scheduled')
    .map((service) => ({
      service,
      opensAt: getAttendanceDateTime(
        service,
        service.attendanceStartTime,
      ),
    }))
    .sort((a, b) => a.opensAt - b.opensAt)

  const activeSession = scheduledServices.find(
    ({ service }) => getAttendanceSessionState(service, now) === 'open',
  )

  if (activeSession) {
    return { state: 'open', service: activeSession.service }
  }

  const nextSession = scheduledServices.find(
    ({ service }) => getAttendanceSessionState(service, now) === 'upcoming',
  )

  if (nextSession) {
    return { state: 'upcoming', service: nextSession.service }
  }

  return { state: 'closed', service: null }
}

export function getServiceStatus(service, now = new Date()) {
  if (service.status === 'Cancelled') return 'Cancelled'

  const attendanceEnd = new Date(
    `${service.date}T${service.attendanceEndTime}:00`,
  )

  if (now > attendanceEnd) return 'Completed'

  return 'Scheduled'
}

export function formatServiceDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatServiceTime(time) {
  return new Date(`2000-01-01T${time}:00`).toLocaleTimeString('en-NG', {
    hour: 'numeric',
    minute: '2-digit',
  })
}
