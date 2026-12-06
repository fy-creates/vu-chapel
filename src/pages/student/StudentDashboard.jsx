import { Link } from 'react-router'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CircleX,
  Clock3,
  MapPin,
  UserRound,
} from 'lucide-react'

import StatCard from '../../components/ui/StatCard'
import {
  student,
  chapelServices,
  pastServices,
  attendanceStats,
  formatServiceDate,
} from '../../data/studentData'

const RING_RADIUS = 56
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function AttendanceRing({ percentage, present, total }) {
  const offset = RING_CIRCUMFERENCE * (1 - percentage / 100)

  return (
    <div
      role="img"
      aria-label={`Attendance rate ${percentage} percent. ${present} of ${total} completed services attended.`}
      className="relative mx-auto h-44 w-44 shrink-0 md:mx-0"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="70" cy="70" r={RING_RADIUS} fill="none" strokeWidth="10" className="stroke-white/15" />
        <circle
          cx="70"
          cy="70"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          className="animate-ring-fill stroke-brand-300 motion-reduce:animate-none"
          style={{
            strokeDasharray: RING_CIRCUMFERENCE,
            strokeDashoffset: offset,
            '--ring-circumference': RING_CIRCUMFERENCE,
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
        <span className="font-display text-5xl font-medium leading-none tracking-[-0.02em] tabular-nums">
          {percentage}
          <span className="text-2xl text-brand-200">%</span>
        </span>
        <span className="mt-1 text-xs text-brand-200">
          {present} of {total} services
        </span>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const present = status === 'present'
  const Icon = present ? CheckCircle2 : CircleX

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        present ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'
      }`}
    >
      <Icon size={14} aria-hidden="true" />
      {present ? 'Present' : 'Absent'}
    </span>
  )
}

function IdentityItem({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-brand-200">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold text-white">{value}</dd>
    </div>
  )
}

function NextServiceTicket({ service }) {
  if (!service) {
    return (
      <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
        <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Next chapel service</h2>
        <p className="mt-3 text-sm text-muted">
          No upcoming chapel service has been scheduled.
        </p>
      </section>
    )
  }

  const date = new Date(`${service.date}T00:00:00`)
  const day = date.getDate()
  const month = date.toLocaleString('en-GB', { month: 'short' })

  return (
    <section
      aria-labelledby="next-service"
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card"
    >
      <div className="flex items-stretch">
        <div className="flex w-24 shrink-0 flex-col items-center justify-center bg-brand-700 py-6 text-white">
          <span className="font-display text-5xl font-medium leading-none tabular-nums">{day}</span>
          <span className="mt-1 text-sm font-semibold text-brand-100">{month}</span>
        </div>

        <div className="flex-1 border-l border-dashed border-brand-200 p-5">
          <h2 id="next-service" className="text-sm font-semibold text-brand-700">
            Next chapel service
          </h2>
          <p className="mt-1 text-lg font-bold leading-snug text-ink">{service.title}</p>

          <dl className="mt-3 space-y-1.5 text-sm text-muted">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Time</dt>
              <Clock3 size={15} aria-hidden="true" />
              <dd>{service.time}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Venue</dt>
              <MapPin size={15} aria-hidden="true" />
              <dd>{service.venue}</dd>
            </div>
          </dl>

          <Link
            to="/student/services"
            className="mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
          >
            View all services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function StudentDashboard() {
  const nextService = chapelServices.find((service) => service.status === 'upcoming')

  const recentServices = [...pastServices]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4)

  return (
    <div className="space-y-8">
      {/* Hero: identity and the attendance rate in one place */}
      <section className="stage-glow relative isolate overflow-hidden rounded-3xl bg-brand-950 p-6 text-white sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="stage-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay"
        />

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Welcome back, {student.fullName.split(' ')[0]}
            </h1>
            <p className="mt-3 text-base leading-7 text-white/85">
              You have attended {attendanceStats.present} of {attendanceStats.total} completed
              chapel services.
            </p>

            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <IdentityItem label="Matriculation number" value={student.matricNumber} />
              <IdentityItem label="Department" value={student.department} />
              <IdentityItem label="Level" value={`${student.level} Level`} />
            </dl>

            <Link
              to="/student/profile"
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-white/12 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300 motion-reduce:transition-none"
            >
              <UserRound size={17} aria-hidden="true" />
              My profile
            </Link>
          </div>

          <AttendanceRing
            percentage={attendanceStats.percentage}
            present={attendanceStats.present}
            total={attendanceStats.total}
          />
        </div>
      </section>

      {/* Counts */}
      <section aria-label="Attendance counts" className="grid grid-cols-2 gap-4 sm:grid-cols-3 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        <StatCard
          label="Present"
          value={attendanceStats.present}
          description="Services attended"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          label="Absent"
          value={attendanceStats.absent}
          description="Services missed"
          icon={CircleX}
          tone="danger"
        />
        <StatCard
          label="Total services"
          value={attendanceStats.total}
          description="Completed services"
          icon={CalendarDays}
          tone="neutral"
        />
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
        {/* Recent attendance */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink">
                Recent attendance
              </h2>
              <p className="mt-1 text-sm text-muted">Your latest chapel attendance records.</p>
            </div>

            <Link
              to="/student/history"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
            >
              View full history <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <ul className="divide-y divide-line">
            {recentServices.map((service) => (
              <li
                key={service.id}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-brand-50/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-ink">{service.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {formatServiceDate(service.date)} · {service.time}
                  </p>
                </div>

                <StatusBadge status={service.status} />
              </li>
            ))}
          </ul>

          {recentServices.length === 0 && (
            <p className="p-5 text-sm text-muted">No attendance records are available yet.</p>
          )}
        </section>

        <div className="space-y-6">
          <NextServiceTicket service={nextService} />
        </div>
      </div>

      <p className="text-xs text-muted">
        Attendance information shown here is demonstration data and may not reflect official
        university records.
      </p>
    </div>
  )
}
