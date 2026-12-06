import { useNavigate } from 'react-router'

import PortalLayout from './PortalLayout'
import { adminNavigation } from './navigation'
import { useAuth } from '../context/useAuth'

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/admin/login')
  }

  return (
    <PortalLayout
      title="Administration"
      items={adminNavigation}
      user={{
        name: user?.name || user?.email || 'Administrator',
        role: 'Administrator',
      }}
      onLogout={handleLogout}
    />
  )
}
