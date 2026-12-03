import PortalLayout from './PortalLayout'
import { protocolNavigation } from './navigation'
import { useAuth } from '../context/useAuth'

export default function ProtocolLayout() {
  const { user, logout } = useAuth()

  async function handleLogout() {
    await logout()
  }

  return (
    <PortalLayout
      title="Protocol Portal"
      items={protocolNavigation}
      user={{
        name: user?.name || 'Protocol Officer',
        role: 'Protocol Officer',
      }}
      onLogout={handleLogout}
    />
  )
}
