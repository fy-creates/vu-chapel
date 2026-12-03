const STORAGE_KEY = 'vu-chapel-system-settings-v1'

export const defaultSettings = {
  systemName: 'VU Chapel',
  institutionName: 'Vision University',
  academicSession: '2026/2027',
  timezone: 'Africa/Lagos',
  defaultVenue: 'University Chapel',
}

export function getSystemSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored
      ? { ...defaultSettings, ...JSON.parse(stored) }
      : defaultSettings
  } catch {
    return defaultSettings
  }
}

export function saveSystemSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}

export function resetSystemSettings() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Local demo storage may be unavailable.
  }

  return defaultSettings
}
