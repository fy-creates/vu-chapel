import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { isAdministrator } from '../../context/authRoles'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const { adminLogin, status, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (status === 'authenticated' && user) {
    return (
      <Navigate
        to={isAdministrator(user) ? '/admin' : '/protocol'}
        replace
      />
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      setMessage('Enter your email address and password.')
      return
    }

    setSubmitting(true)

    try {
      await adminLogin(email.trim(), password)
      const destination = location.state?.from?.pathname || '/admin'
      navigate(destination, { replace: true })
    } catch (error) {
      setMessage(error.message || 'Unable to sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-page px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
            <ShieldCheck size={34} strokeWidth={1.8} />
          </div>

          <p className="mt-6 text-sm font-semibold text-brand-700">
            VU Chapel
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            Admin Portal
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Sign in with the Administrator account assigned to you.
          </p>
        </div>

        <section className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Administrator sign in</h2>
              <p className="text-xs text-muted">Restricted access</p>
            </div>
          </div>

          {status === 'unavailable' && (
            <div className="mb-5 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm leading-6 text-brand-900">
              <p className="font-semibold">Backend connection pending</p>
              <p className="mt-1">
                The Admin login interface is ready. Sign-in will become
                available when the authentication API is connected.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setMessage('')
                  }}
                  placeholder="Enter your assigned email"
                  className="w-full rounded-2xl border border-line bg-surface shadow-card py-3 pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Password
              </label>
              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setMessage('')
                  }}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-line bg-surface shadow-card py-3 pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                  required
                />
              </div>
            </div>

            {message && (
              <p
                role="alert"
                className="rounded-lg bg-danger-soft px-4 py-3 text-sm leading-6 text-danger"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || status === 'unavailable'}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-700 to-brand-950 px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Signing in...' : 'Sign in to Admin'}
              {!submitting && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-6 text-center text-xs leading-5 text-muted">
            Administrator accounts are created and managed by an authorised
            administrator.
          </p>
        </section>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm font-semibold text-brand-700 transition hover:text-brand-900"
          >
            Back to VU Chapel
          </Link>
        </div>

        <footer className="mt-8 text-center text-xs text-muted">
          © 2026 VU Chapel · FY Creatives
        </footer>
      </div>
    </main>
  )
}
