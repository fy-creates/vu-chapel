import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../context/useAuth'
import { DEMO_MODE } from '../../config/demo'
import { isAdministrator } from '../../context/authRoles'

export default function AdminRoute() {
  const { user, status } = useAuth()
  const location = useLocation()

  // Demo mode: let every page be viewed without signing in.
  if (DEMO_MODE) return <Outlet />

  if (status === 'checking') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-page">
        <p className="text-sm font-medium text-muted">
          Checking your session...
        </p>
      </main>
    )
  }

  if (status === 'authenticated' && user && !isAdministrator(user)) {
    return <Navigate to="/protocol" replace />
  }

  if (status !== 'authenticated' || !user) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return <Outlet />
}
