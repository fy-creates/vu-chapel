export const protocolServices = [
  {
    id: 'SVC-009',
    title: 'Sunday Chapel Service',
    date: '2026-12-06',
    attendanceStartTime: '07:00',
    attendanceEndTime: '08:00',
    venue: 'University Chapel',
    status: 'Scheduled',
  },
  {
    id: 'SVC-010',
    title: 'Second Chapel Service',
    date: '2026-12-06',
    attendanceStartTime: '08:20',
    attendanceEndTime: '09:20',
    venue: 'University Chapel',
    status: 'Scheduled',
  },
]

export const recentProtocolActivity = [
  {
    id: 1,
    name: 'Daniel Okafor',
    matricNumber: 'VU/CSC/2023/001',
    time: '09:42 AM',
    service: 'Sunday Chapel Service',
  },
  {
    id: 2,
    name: 'Sarah Williams',
    matricNumber: 'VU/CSC/2022/014',
    time: '09:38 AM',
    service: 'Sunday Chapel Service',
  },
  {
    id: 3,
    name: 'Michael James',
    matricNumber: 'VU/ENG/2023/008',
    time: '09:35 AM',
    service: 'Sunday Chapel Service',
  },
]

function getWindowDate(date, time) {
  return new Date(`${date}T${time}:00`)
}

export function getProtocolSessionState(service, now = new Date()) {
  if (service.status !== 'Scheduled') return 'closed'

  const opensAt = getWindowDate(service.date, service.attendanceStartTime)
  const closesAt = getWindowDate(service.date, service.attendanceEndTime)

  if (now >= opensAt && now < closesAt) return 'open'
  if (now < opensAt) return 'upcoming'

  return 'closed'
}

export function formatProtocolDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatProtocolTime(time) {
  return new Date(`2000-01-01T${time}:00`).toLocaleTimeString('en-NG', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

// Demonstration records for the Protocol Attendance History page.
// Replace with verified backend records during the integration phase.
export const protocolHistoryRecords = [
  {
    id: 'HIST-001',
    title: 'Sunday Chapel Service',
    serviceType: 'Sunday Service',
    date: '2026-11-29',
    attendanceStartTime: '07:00',
    attendanceEndTime: '08:00',
    venue: 'University Chapel',
    studentsRecorded: 248,
  },
  {
    id: 'HIST-002',
    title: 'Midweek Chapel Service',
    serviceType: 'Midweek Service',
    date: '2026-11-25',
    attendanceStartTime: '16:00',
    attendanceEndTime: '17:00',
    venue: 'University Chapel',
    studentsRecorded: 186,
  },
  {
    id: 'HIST-003',
    title: 'Sunday Chapel Service',
    serviceType: 'Sunday Service',
    date: '2026-11-22',
    attendanceStartTime: '07:00',
    attendanceEndTime: '08:00',
    venue: 'University Chapel',
    studentsRecorded: 231,
  },
  {
    id: 'HIST-004',
    title: 'Special Thanksgiving Service',
    serviceType: 'Special Event',
    date: '2026-11-20',
    attendanceStartTime: '10:00',
    attendanceEndTime: '12:00',
    venue: 'University Auditorium',
    studentsRecorded: 312,
  },
  {
    id: 'HIST-005',
    title: 'Midweek Chapel Service',
    serviceType: 'Midweek Service',
    date: '2026-11-18',
    attendanceStartTime: '16:00',
    attendanceEndTime: '17:00',
    venue: 'University Chapel',
    studentsRecorded: 174,
  },
]
