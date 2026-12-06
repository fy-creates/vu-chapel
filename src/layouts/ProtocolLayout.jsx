import { useNavigate } from 'react-router'

import PortalLayout from './PortalLayout'
import { protocolNavigation } from './navigation'
import { useAuth } from '../context/useAuth'

export default function ProtocolLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/protocol/login')
  }

  return (
    <PortalLayout
      title="Protocol portal"
      items={protocolNavigation}
      user={{
        name: user?.name || 'Protocol Officer',
        role: 'Protocol Officer',
      }}
      onLogout={handleLogout}
    />
  )
}
