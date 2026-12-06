import { Bell, LogOut, Menu, Search } from 'lucide-react'

export default function Topbar({
  onMenuClick,
  onLogout,
  user = { name: 'User', role: 'Portal User' },
}) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-page/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-muted hover:bg-brand-50 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="hidden items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 sm:flex">
          <Search size={17} className="text-muted" />
          <span className="text-sm text-muted">Search...</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-muted hover:bg-brand-50"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-600" />
        </button>

        <div className="h-8 border-l border-line" />

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-sm font-bold text-white">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-ink">
              {user.name}
            </p>
            <p className="text-xs text-muted">{user.role}</p>
          </div>
        </div>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            title="Log out"
            className="rounded-lg p-2 text-muted transition hover:bg-danger-soft hover:text-danger"
          >
            <LogOut size={19} />
          </button>
        )}
      </div>
    </header>
  )
}
