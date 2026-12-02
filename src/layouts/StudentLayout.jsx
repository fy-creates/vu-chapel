
import PortalLayout from './PortalLayout'
import { studentNavigation } from './navigation'

export default function StudentLayout() {
  return (
    <PortalLayout
      title="Student Portal"
      items={studentNavigation}
      user={{ name: 'Student', role: 'Student' }}
    />
  )
}
