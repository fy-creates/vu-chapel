
export const student = {
  fullName: 'Daniel Okafor',
  matricNumber: 'VU/CSC/2023/001',
  department: 'Computer Science',
  faculty: 'Computing',
  level: '300',
}

export const chapelServices = [
  {
    id: 'SVC-001',
    title: 'Sunday Chapel Service',
    date: '2026-11-29',
    time: '9:00 AM',
    venue: 'University Chapel',
    status: 'present',
  },
  {
    id: 'SVC-002',
    title: 'Midweek Chapel Service',
    date: '2026-11-25',
    time: '5:00 PM',
    venue: 'University Chapel',
    status: 'present',
  },
  {
    id: 'SVC-003',
    title: 'Sunday Chapel Service',
    date: '2026-11-22',
    time: '9:00 AM',
    venue: 'University Chapel',
    status: 'absent',
  },
  {
    id: 'SVC-004',
    title: 'Midweek Chapel Service',
    date: '2026-11-18',
    time: '5:00 PM',
    venue: 'University Chapel',
    status: 'present',
  },
  {
    id: 'SVC-005',
    title: 'Sunday Chapel Service',
    date: '2026-11-15',
    time: '9:00 AM',
    venue: 'University Chapel',
    status: 'present',
  },
  {
    id: 'SVC-006',
    title: 'Midweek Chapel Service',
    date: '2026-11-11',
    time: '5:00 PM',
    venue: 'University Chapel',
    status: 'absent',
  },
  {
    id: 'SVC-007',
    title: 'Sunday Chapel Service',
    date: '2026-11-08',
    time: '9:00 AM',
    venue: 'University Chapel',
    status: 'present',
  },
  {
    id: 'SVC-008',
    title: 'Midweek Chapel Service',
    date: '2026-11-04',
    time: '5:00 PM',
    venue: 'University Chapel',
    status: 'present',
  },
  {
    id: 'SVC-009',
    title: 'Sunday Chapel Service',
    date: '2026-12-06',
    time: '9:00 AM',
    venue: 'University Chapel',
    status: 'upcoming',
  },
  {
    id: 'SVC-010',
    title: 'Midweek Chapel Service',
    date: '2026-12-09',
    time: '5:00 PM',
    venue: 'University Chapel',
    status: 'upcoming',
  },
]

export const pastServices = chapelServices.filter(
  (service) => service.status === 'present' || service.status === 'absent',
)

export const attendedServices = pastServices.filter(
  (service) => service.status === 'present',
)

export const missedServices = pastServices.filter(
  (service) => service.status === 'absent',
)

export const attendanceStats = {
  total: pastServices.length,
  present: attendedServices.length,
  absent: missedServices.length,
  percentage: pastServices.length
    ? Math.round((attendedServices.length / pastServices.length) * 100)
    : 0,
}

export function formatServiceDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
