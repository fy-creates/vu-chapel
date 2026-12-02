
import PortalLayout from './PortalLayout'
import { adminNavigation } from './navigation'

export default function AdminLayout() {
  return (
    <PortalLayout
      title="Administration"
      items={adminNavigation}
      user={{ name: 'Administrator', role: 'System Admin' }}
    />
  )
}

