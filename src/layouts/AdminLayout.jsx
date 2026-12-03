import PortalLayout from './PortalLayout'
import { adminNavigation } from './navigation'
import { useAuth } from '../context/useAuth'

export default function AdminLayout() {
  const { user, logout } = useAuth()

  return (
    <PortalLayout
      title="Administration"
      items={adminNavigation}
      user={{
        name: user?.name || user?.email || 'Administrator',
        role: 'Administrator',
      }}
      onLogout={logout}
    />
  )
}
