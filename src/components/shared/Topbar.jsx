import { useLocation } from 'react-router'
import { Bell, CalendarDays, ChevronRight, LogOut, Menu } from 'lucide-react'

function findCurrentPage(items, pathname) {
  const exact = items.find((item) => item.path === pathname)
  if (exact) return exact

  return [...items]
    .sort((a, b) => b.path.length - a.path.length)
    .find((item) => pathname.startsWith(`${item.path}/`))
}

export default function Topbar({
  onMenuClick,
  onLogout,
  portalTitle,
  items = [],
  user = { name: 'User', role: 'Portal User' },
}) {
  const { pathname } = useLocation()
  const currentPage = findCurrentPage(items, pathname)

  const today = new Date().toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-page/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 lg:hidden"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-1.5 text-sm">
            {portalTitle && (
              <li className="hidden text-muted sm:block">{portalTitle}</li>
            )}
            {portalTitle && currentPage && (
              <li aria-hidden="true" className="hidden text-brand-300 sm:block">
                <ChevronRight size={15} />
              </li>
            )}
            {currentPage && (
              <li
                aria-current="page"
                className="truncate font-display text-lg font-medium tracking-[-0.01em] text-ink"
              >
                {currentPage.label}
              </li>
            )}
          </ol>
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-muted md:flex">
          <CalendarDays size={16} className="text-brand-700" aria-hidden="true" />
          <span>{today}</span>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600"
        >
          <Bell size={18} aria-hidden="true" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-brand-600 ring-2 ring-surface" />
        </button>

        <div className="flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1 pr-1 sm:pr-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-sm font-bold text-white">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-ink">{user.name}</p>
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
