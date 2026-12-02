
import { NavLink } from 'react-router'
import { LogOut, X } from 'lucide-react'
import LogoPlaceholder from './LogoPlaceholder'

export default function Sidebar({
  title,
  items,
  open = false,
  onClose,
  onLogout,
}) {
  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col
          border-r border-line bg-surface
          transition-transform duration-200
          lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex h-20 items-center justify-between border-b border-line px-5">
          <LogoPlaceholder />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-muted hover:bg-brand-50 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pb-2 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            {title}
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-3 rounded-lg px-3 py-2.5
                text-sm font-medium transition-colors
                ${
                  isActive
                    ? 'bg-brand-100 text-brand-800'
                    : 'text-muted hover:bg-brand-50 hover:text-brand-800'
                }
              `}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-line p-3">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-danger-soft hover:text-danger"
          >
            <LogOut size={19} />
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
