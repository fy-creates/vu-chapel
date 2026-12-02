import PortalLayout from './PortalLayout'
import { protocolNavigation } from './navigation'

export default function ProtocolLayout() {
  return (
    <PortalLayout
      title="Protocol Portal"
      items={protocolNavigation}
      user={{ name: 'Protocol Officer', role: 'Protocol' }}
    />
  )
}
