
import { student, chapelServices } from './studentData'

const RECORDS_STORAGE_KEY = 'vu-chapel-attendance-records-v1'
const AUDIT_STORAGE_KEY = 'vu-chapel-attendance-audit-v1'

const initialAttendanceRecords = chapelServices
  .filter(
    (service) =>
      service.status === 'present' || service.status === 'absent',
  )
  .map((service) => ({
    id: `ATT-${service.id}`,
    studentId: 'STU-001',
    studentName: student.fullName,
    matricNumber: student.matricNumber,
    department: student.department,
    faculty: student.faculty,
    level: student.level,
    serviceId: service.id,
    serviceTitle: service.title,
    serviceDate: service.date,
    venue: service.venue,
    status: service.status,
    timeRecorded: service.status === 'present' ? service.time : null,
    recordedBy: 'Protocol (demo)',
    source: 'Demo attendance history',
  }))

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)

    if (saved) {
      const parsed = JSON.parse(saved)
      return Array.isArray(parsed) ? parsed : fallback
    }
  } catch {
    // Use demonstration data when storage is unavailable.
  }

  return fallback
}

export function getAttendanceRecords() {
  return readStorage(RECORDS_STORAGE_KEY, initialAttendanceRecords)
}

export function saveAttendanceRecords(records) {
  try {
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records))
  } catch {
    // Keep the current page usable if storage is unavailable.
  }
}

export function getAttendanceAuditLogs() {
  return readStorage(AUDIT_STORAGE_KEY, [])
}

export function saveAttendanceAuditLogs(logs) {
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs))
  } catch {
    // Keep the current page usable if storage is unavailable.
  }
}
