import { NavLink } from 'react-router'
import { LogOut, X } from 'lucide-react'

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
          className="fixed inset-0 z-40 bg-brand-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          stage-glow isolate fixed bottom-0 left-0 top-0 z-50 flex w-64 flex-col
          bg-brand-950 text-white
          transition-transform duration-200 motion-reduce:transition-none
          lg:top-[4.5rem] lg:z-30 lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Phone drawer header (the top bar is covered while the drawer is open) */}
        <div className="flex h-[4.5rem] items-center justify-between border-b border-white/10 px-5 lg:hidden">
          <p className="text-base font-bold tracking-tight">VU Chapel</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-300"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pb-2 pt-6">
          <p className="text-sm font-semibold text-brand-200">{title}</p>
        </div>

        <nav aria-label={title} className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={onClose}
              className={({ isActive }) => `
                relative flex items-center gap-3 rounded-xl px-3 py-2.5
                text-sm font-medium transition-colors motion-reduce:transition-none
                focus-visible:outline-2 focus-visible:outline-brand-300
                ${
                  isActive
                    ? 'bg-white/12 text-white'
                    : 'text-white/75 hover:bg-white/8 hover:text-white'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-accent"
                    />
                  )}
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-300 motion-reduce:transition-none"
          >
            <LogOut size={19} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
