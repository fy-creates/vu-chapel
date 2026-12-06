
import { useState } from 'react'
import { Outlet } from 'react-router'
import Sidebar from '../components/shared/Sidebar'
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
      <Sidebar
        title={title}
        items={items}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={onLogout}
      />

      <div className="min-h-screen lg:pl-64">
        <Topbar
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
