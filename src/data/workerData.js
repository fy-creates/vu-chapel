const STORAGE_KEY = 'vu-chapel-workers-v1'

export const initialAccounts = [
  {
    id: 'ACC-001',
    fullName: 'Alex Morgan',
    email: 'protocol.demo@example.com',
    role: 'Protocol Officer',
    status: 'Active',
    dateAdded: '2026-11-20',
  },
  {
    id: 'ACC-002',
    fullName: 'Taylor James',
    email: 'admin.demo@example.com',
    role: 'Administrator',
    status: 'Active',
    dateAdded: '2026-11-20',
  },
]

export function getAccounts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : initialAccounts
  } catch {
    return initialAccounts
  }
}

export function saveAccounts(accounts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts))
  } catch {
    // Local demo storage may be unavailable.
  }
}
