import { Link, useLocation } from 'react-router'
import { Bell, CalendarDays, ChevronRight, LogOut, Menu } from 'lucide-react'

import Logo3D from './Logo3D'

function findCurrentPage(items, pathname) {
  const exact = items.find((item) => item.path === pathname)
  if (exact) return exact

  return [...items]
    .sort((a, b) => b.path.length - a.path.length)
    .find((item) => pathname.startsWith(`${item.path}/`))
}

const iconButton =
  'flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300 motion-reduce:transition-none'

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
    <header className="fixed inset-x-0 top-0 z-40 flex h-[4.5rem] items-center justify-between gap-3 border-b border-white/10 bg-brand-950 px-4 text-white sm:px-6">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className={`${iconButton} shrink-0 lg:hidden`}
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <Link
          to={items[0]?.path || '/'}
          aria-label="VU Chapel home"
          className="flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-300"
        >
          <Logo3D size={52} />
          <span className="hidden leading-tight sm:block">
            <span className="block text-base font-bold tracking-tight">VU Chapel</span>
            <span className="block text-xs text-brand-200">Vision University</span>
          </span>
        </Link>

        <span aria-hidden="true" className="hidden h-8 w-px bg-white/15 lg:block" />

        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-1.5 text-sm">
            {portalTitle && (
              <li className="hidden text-white/70 lg:block">{portalTitle}</li>
            )}
            {portalTitle && currentPage && (
              <li aria-hidden="true" className="hidden text-white/40 lg:block">
                <ChevronRight size={15} />
              </li>
            )}
            {currentPage && (
              <li
                aria-current="page"
                className="truncate font-display text-lg font-medium tracking-[-0.01em] text-white"
              >
                {currentPage.label}
              </li>
            )}
          </ol>
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm text-white md:flex">
          <CalendarDays size={16} className="text-brand-300" aria-hidden="true" />
          <span>{today}</span>
        </div>

        <button type="button" aria-label="Notifications" className={`${iconButton} relative`}>
          <Bell size={18} aria-hidden="true" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent ring-2 ring-brand-950" />
        </button>

        <div className="flex items-center gap-2.5 rounded-full bg-white/10 py-1 pl-1 pr-1 sm:pr-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-sm font-bold text-white">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-white/70">{user.role}</p>
          </div>
        </div>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            title="Log out"
            className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={19} />
          </button>
        )}
      </div>
    </header>
  )
}
