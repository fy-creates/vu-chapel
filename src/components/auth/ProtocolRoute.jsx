import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../context/useAuth'
import { isProtocolOfficer } from '../../context/authRoles'

export default function ProtocolRoute() {
  const { user, status } = useAuth()
  const location = useLocation()

  if (status === 'checking') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-page">
        <p className="text-sm font-medium text-muted">
          Checking your session...
        </p>
      </main>
    )
  }

  if (status === 'authenticated' && user && !isProtocolOfficer(user)) {
    return <Navigate to="/admin" replace />
  }

  if (status !== 'authenticated' || !user) {
    return (
      <Navigate
        to="/protocol/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return <Outlet />
}
