import { useNavigate } from 'react-router'

import PortalLayout from './PortalLayout'
import { studentNavigation } from './navigation'

export default function StudentLayout() {
  const navigate = useNavigate()

  return (
    <PortalLayout
      title="Student portal"
      items={studentNavigation}
      user={{ name: 'Student', role: 'Student' }}
      onLogout={() => navigate('/')}
    />
  )
}
