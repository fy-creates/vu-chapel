import { useState } from 'react'
import { Outlet } from 'react-router'

import Sidebar from '../components/shared/Sidebar'
import SiteFooter from '../components/shared/SiteFooter'
import Topbar from '../components/shared/Topbar'

export default function PortalLayout({
  title,
  items,
  user,
  onLogout,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-page">
      <Topbar
        user={user}
        portalTitle={title}
        items={items}
        onMenuClick={() => setSidebarOpen(true)}
      />

      <Sidebar
        title={title}
        items={items}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={onLogout}
      />

      <div className="flex min-h-screen flex-col pt-[4.5rem] lg:pl-64">

        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        <SiteFooter className="px-4 pb-6 pt-2 sm:px-6 lg:px-8" />
      </div>
    </div>
  )
}
