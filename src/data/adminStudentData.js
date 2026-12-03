import { student } from './studentData'

const STORAGE_KEY = 'vu-chapel-admin-students-v1'

export const initialStudents = [
  {
    id: 'STU-001',
    ...student,
    status: 'Active',
  },
]

export function getAdminStudents() {
  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY)

    if (savedStudents) {
      return JSON.parse(savedStudents)
    }
  } catch {
    // Fall back to demonstration data if storage is unavailable.
  }

  return initialStudents
}

export function saveAdminStudents(students) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  } catch {
    // The page remains usable for the current session.
  }
}

