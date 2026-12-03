import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { AuthContext } from './authContext'
import { isProtocolOfficer, isAdministrator } from './authRoles'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'The request could not be completed.')
  }

  return data
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState(
    API_BASE_URL ? 'checking' : 'unavailable',
  )

  useEffect(() => {
    if (!API_BASE_URL) return

    let active = true

    async function restoreSession() {
      try {
        const data = await request('/api/auth/me')

        if (!active) return

        if (isProtocolOfficer(data.user) || isAdministrator(data.user)) {
          setUser(data.user)
          setStatus('authenticated')
        } else {
          setUser(null)
          setStatus('unauthenticated')
        }
      } catch {
        if (active) {
          setUser(null)
          setStatus('unauthenticated')
        }
      }
    }

    restoreSession()

    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (email, password) => {
    if (!API_BASE_URL) {
      throw new Error(
        'Protocol authentication is awaiting backend integration.',
      )
    }

    const data = await request('/api/auth/protocol/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    if (!isProtocolOfficer(data.user)) {
      throw new Error(
        'This account is not authorised to access the Protocol Portal.',
      )
    }

    setUser(data.user)
    setStatus('authenticated')
    return data.user
  }, [])

  const adminLogin = useCallback(async (email, password) => {
    if (!API_BASE_URL) {
      throw new Error(
        'Administrator authentication is awaiting backend integration.',
      )
    }

    const data = await request('/api/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    if (!isAdministrator(data.user)) {
      throw new Error(
        'This account is not authorised to access the Admin Portal.',
      )
    }

    setUser(data.user)
    setStatus('authenticated')
    return data.user
  }, [])

  const logout = useCallback(async () => {
    if (API_BASE_URL) {
      try {
        await request('/api/auth/logout', { method: 'POST' })
      } finally {
        setUser(null)
        setStatus('unauthenticated')
      }
      return
    }

    setUser(null)
    setStatus('unavailable')
  }, [])

  const value = useMemo(
    () => ({ user, status, login, adminLogin, logout }),
    [user, status, login, adminLogin, logout],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
