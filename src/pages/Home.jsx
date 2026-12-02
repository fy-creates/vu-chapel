
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Fingerprint, ShieldCheck, BookOpen } from 'lucide-react'

import campusImage from '../assets/Vision-University-Campus-Entrance.png'
import chapelLogo from '../assets/vu-chapel-logo.jpeg'

export default function Home() {
  const [matricNumber, setMatricNumber] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!matricNumber.trim()) {
      setMessage('Please enter your matriculation number.')
      return
    }

    setMessage(
      'Student authentication is not connected yet. CSIS integration will be enabled once the backend is ready.'
    )
  }

  return (
    <div className="min-h-screen bg-[#faf7fb] text-[#32102f]">
      <main className="grid min-h-screen lg:grid-cols-2">
        {/* Campus section */}
        <section className="relative flex min-h-[240px] flex-col justify-between overflow-hidden bg-[#2b0628] px-6 py-6 sm:min-h-[300px] sm:px-12 lg:min-h-screen lg:px-16 lg:py-12">
          <img
            src={campusImage}
            alt="Vision University campus entrance"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#2b0628]/70 via-[#450b36]/45 to-[#2b0628]/90" />

          <div className="relative z-10 flex items-center gap-3">
            <img
              src={chapelLogo}
              alt="VU Chapel logo"
              className="h-12 w-12 rounded-xl bg-white object-contain p-1 shadow-lg sm:h-14 sm:w-14"
            />
            <div>
              <p className="text-lg font-bold tracking-tight text-white">
                VU Chapel
              </p>
              <p className="text-xs text-white/75">
                Vision University
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-16 hidden max-w-xl lg:block">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
              <Fingerprint size={15} />
              VISION UNIVERSITY
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-white xl:text-6xl">
              Your Chapel,
              <span className="block text-pink-200">
                Your Community.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-8 text-white/80">
              A simpler way to access your chapel attendance records,
              stay informed and remain connected to the Vision University
              Chapel community.
            </p>

            <div className="mt-10 flex flex-wrap gap-7">
              <div className="flex items-center gap-3">
                <Fingerprint size={22} />
                <span className="text-sm font-medium">Attendance tracking</span>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={22} />
                <span className="text-sm font-medium">Secure records</span>
              </div>

              <div className="flex items-center gap-3">
                <BookOpen size={22} />
                <span className="text-sm font-medium">Attendance history</span>
              </div>
            </div>
          </div>

          <p className="relative z-10 mt-8 hidden text-xs text-white/60 lg:block">
            A digital service of Vision University.
          </p>
        </section>

        {/* Student login section */}
        <section className="flex flex-1 flex-col justify-between px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fce7f3] text-[#86134f]">
              <Fingerprint size={29} strokeWidth={1.8} />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a51c68]">
              Student Portal
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome to VU Chapel
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#746273] sm:text-base">
              Sign in to access your chapel attendance records, review
              your attendance history and stay updated on upcoming services.
            </p>

            <form onSubmit={handleSubmit} className="mt-9">
              <label
                htmlFor="matricNumber"
                className="mb-2 block text-sm font-semibold text-[#32102f]"
              >
                Matriculation Number
              </label>

              <input
                id="matricNumber"
                type="text"
                value={matricNumber}
                onChange={(event) => {
                  setMatricNumber(event.target.value)
                  setMessage('')
                }}
                placeholder="Enter your matriculation number"
                autoComplete="username"
                className="w-full rounded-xl border border-[#e8d8e5] bg-white px-4 py-4 text-sm text-[#32102f] outline-none transition placeholder:text-[#ad9eac] focus:border-[#a51c68] focus:ring-4 focus:ring-[#a51c68]/10"
              />

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#a51c68] to-[#4b0b42] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#64103f]/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Continue
                <ArrowRight size={19} />
              </button>

              {message && (
                <p
                  role="status"
                  className="mt-4 rounded-lg bg-[#fce7f3] px-4 py-3 text-sm leading-6 text-[#86134f]"
                >
                  {message}
                </p>
              )}
            </form>

            <div className="mt-12 border-t border-[#eadfe9] pt-7">
              <p className="text-sm font-semibold">
                Your chapel attendance, all in one place.
              </p>
              <p className="mt-2 text-sm leading-6 text-[#817181]">
                Access your records and keep track of your participation
                in university chapel services.
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="mx-auto mt-12 w-full max-w-md border-t border-[#eadfe9] pt-6">
            <div className="flex justify-center gap-6 text-xs font-medium text-[#746273]">
              <Link to="/workers" className="transition hover:text-[#a51c68]">
                Protocol
              </Link>
              <Link to="/admin" className="transition hover:text-[#a51c68]">
                Administrator
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-[#8b7b8b]">
              <span>© 2026 VU Chapel</span>
              <span>Powered by <strong className="text-[#64103f]">Dash & Co.</strong></span>
              <span className="font-semibold text-[#64103f]">FY Creatives</span>
            </div>
          </footer>
        </section>
      </main>
    </div>
  )
}

