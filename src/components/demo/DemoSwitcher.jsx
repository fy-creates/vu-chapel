import { useState } from 'react'
import { Link } from 'react-router'
import { X } from 'lucide-react'

import {
  adminNavigation,
  protocolNavigation,
  studentNavigation,
} from '../../layouts/navigation'

const GROUPS = [
  { title: 'Public', links: [{ label: 'Home (student sign-in)', path: '/' }] },
  { title: 'Student portal', links: studentNavigation },
  {
    title: 'Protocol portal',
    links: [{ label: 'Sign-in page', path: '/protocol/login' }, ...protocolNavigation],
  },
  {
    title: 'Administrator portal',
    links: [{ label: 'Sign-in page', path: '/admin/login' }, ...adminNavigation],
  },
]

/** Floating page index shown only in demo mode. */
export default function DemoSwitcher() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <nav
          id="demo-pages"
          aria-label="Demo pages"
          className="max-h-[70dvh] w-64 overflow-y-auto rounded-2xl border border-brand-200 bg-white p-4 shadow-2xl shadow-brand-950/20"
        >
          <p className="text-sm font-bold text-ink">All pages</p>
          <p className="mt-1 text-xs leading-5 text-muted">
            Demo mode: sign-in is bypassed and the data is sample data.
          </p>

          {GROUPS.map((group) => (
            <div key={group.title} className="mt-4">
              <p className="text-xs font-semibold text-brand-800">{group.title}</p>
              <ul className="mt-1.5 space-y-0.5">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-2 py-1.5 text-sm text-ink transition-colors hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-2 focus-visible:outline-brand-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="demo-pages"
        className="flex h-11 items-center gap-2 rounded-full bg-brand-950 px-5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
      >
        {open ? (
          <>
            <X size={16} aria-hidden="true" /> Close
          </>
        ) : (
          'Demo pages'
        )}
      </button>
    </div>
  )
}
