
import { Link } from 'react-router'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CircleX,
  ClipboardCheck,
  Clock3,
  MapPin,
  UserRound,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import {
  student,
  chapelServices,
  pastServices,
  attendanceStats,
  formatServiceDate,
} from '../../data/studentData'

function StatCard({ label, value, description, icon: Icon, iconClass }) {
  return (
    <div className="rounded-xl border border-[#e8e2f0] bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-ink">
            {value}
          </p>
          <p className="mt-1 text-xs text-muted">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    present: 'bg-green-50 text-green-700',
    absent: 'bg-red-50 text-red-700',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status === 'present' ? 'Present' : 'Absent'}
    </span>
  )
}

export default function StudentDashboard() {
  const nextService = chapelServices.find(
    (service) => service.status === 'upcoming',
  )

  const recentServices = [...pastServices]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${student.fullName.split(' ')[0]}`}
        description="Here's an overview of your chapel attendance."
        action={
          <Link
            to="/student/profile"
            className="inline-flex items-center gap-2 rounded-lg border border-[#e8e2f0] bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-[#f8f3fc]"
          >
            <UserRound size={17} />
            My Profile
          </Link>
        }
      />

      {/* Student identity */}
      <section className="flex flex-col gap-3 rounded-xl border border-[#e8e2f0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">Student information</p>
          <h2 className="mt-1 text-lg font-bold text-ink">
            {student.fullName}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {student.matricNumber}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div>
            <p className="text-xs text-muted">Department</p>
            <p className="mt-1 font-semibold text-ink">
              {student.department}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted">Level</p>
            <p className="mt-1 font-semibold text-ink">
              {student.level} Level
            </p>
          </div>
        </div>
      </section>

      {/* Attendance statistics */}
      <section>
        <div className="mb-3">
          <h2 className="text-base font-bold text-ink">
            Attendance overview
          </h2>
          <p className="mt-1 text-sm text-muted">
            Your chapel attendance at a glance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Attendance rate"
            value={`${attendanceStats.percentage}%`}
            description="Of completed services"
            icon={ClipboardCheck}
            iconClass="bg-[#f2e6f9] text-[#7327a5]"
          />
          <StatCard
            label="Present"
            value={attendanceStats.present}
            description="Services attended"
            icon={CheckCircle2}
            iconClass="bg-green-50 text-green-700"
          />
          <StatCard
            label="Absent"
            value={attendanceStats.absent}
            description="Services missed"
            icon={CircleX}
            iconClass="bg-red-50 text-red-700"
          />
          <StatCard
            label="Total services"
            value={attendanceStats.total}
            description="Completed services"
            icon={CalendarDays}
            iconClass="bg-gray-100 text-gray-600"
          />
        </div>
      </section>

      {/* Attendance progress and next service */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-[#e8e2f0] bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-ink">Attendance progress</h2>
              <p className="mt-1 text-sm text-muted">
                Your attendance across completed services.
              </p>
            </div>
            <span className="text-2xl font-bold text-[#7327a5]">
              {attendanceStats.percentage}%
            </span>
          </div>

          <div
            className="mt-5 h-3 overflow-hidden rounded-full bg-[#f2e6f9]"
            role="progressbar"
            aria-label="Attendance percentage"
            aria-valuenow={attendanceStats.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#7327a5] transition-all"
              style={{ width: `${attendanceStats.percentage}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-xs text-muted">
            <span>{attendanceStats.present} attended</span>
            <span>{attendanceStats.absent} missed</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#e8e2f0] bg-white p-5">
          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="text-[#7327a5]" />
            <h2 className="font-bold text-ink">Next chapel service</h2>
          </div>

          {nextService ? (
            <>
              <h3 className="mt-4 text-lg font-bold text-ink">
                {nextService.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} />
                  {formatServiceDate(nextService.date)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} />
                  {nextService.time}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} />
                  {nextService.venue}
                </span>
              </div>
              <Link
                to="/student/services"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7327a5] hover:text-[#591e80]"
              >
                View all services <ArrowRight size={16} />
              </Link>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">
              No upcoming chapel service has been scheduled.
            </p>
          )}
        </div>
      </section>

      {/* Recent attendance */}
      <section className="overflow-hidden rounded-xl border border-[#e8e2f0] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#e8e2f0] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-ink">Recent attendance</h2>
            <p className="mt-1 text-sm text-muted">
              Your latest chapel attendance records.
            </p>
          </div>

          <Link
            to="/student/history"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7327a5] hover:text-[#591e80]"
          >
            View full history <ArrowRight size={16} />
          </Link>
        </div>

        <div className="divide-y divide-[#f0ebf4]">
          {recentServices.map((service) => (
            <div
              key={service.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-ink">{service.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {formatServiceDate(service.date)} · {service.time}
                </p>
              </div>

              <StatusBadge status={service.status} />
            </div>
          ))}
        </div>

        {recentServices.length === 0 && (
          <p className="p-5 text-sm text-muted">
            No attendance records are available yet.
          </p>
        )}
      </section>

      <p className="text-xs text-muted">
        Attendance information shown here is demonstration data and may not
        reflect official university records.
      </p>
    </div>
  )
}
