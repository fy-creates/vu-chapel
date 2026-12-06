
import {
  Users,
  CalendarDays,
  ChartNoAxesCombined,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  ClipboardCheck,
  Plus,
  UserPlus,
  FileBarChart,
} from 'lucide-react'
import { Link } from 'react-router'
import PageHeader from '../../components/shared/PageHeader'
import StatCard from '../../components/ui/StatCard'

const stats = [
  {
    label: 'Registered Students',
    value: '1,250',
    change: '+8.2%',
    description: 'Compared to last semester',
    icon: Users,
  },
  {
    label: 'Services Conducted',
    value: '24',
    change: '+4',
    description: 'This academic session',
    icon: CalendarDays,
  },
  {
    label: 'Average Attendance',
    value: '78.4%',
    change: '+5.6%',
    description: 'Compared to previous month',
    icon: ChartNoAxesCombined,
  },
  {
    label: 'Active Workers',
    value: '18',
    change: 'Active',
    description: 'Authorized protocol workers',
    icon: ShieldCheck,
  },
]

const attendanceData = [
  { day: 'Mon', value: 45 },
  { day: 'Tue', value: 62 },
  { day: 'Wed', value: 55 },
  { day: 'Thu', value: 75 },
  { day: 'Fri', value: 60 },
  { day: 'Sat', value: 85 },
  { day: 'Sun', value: 96 },
]

const faculties = [
  { name: 'Computing', percentage: 88 },
  { name: 'Engineering', percentage: 76 },
  { name: 'Management Sciences', percentage: 68 },
  { name: 'Natural Sciences', percentage: 82 },
]

const activities = [
  {
    name: 'Sunday Worship Service',
    date: '30 Nov 2026',
    attendance: '842 students',
    status: 'Completed',
  },
  {
    name: 'Wednesday Bible Study',
    date: '26 Nov 2026',
    attendance: '615 students',
    status: 'Completed',
  },
  {
    name: 'Sunday Worship Service',
    date: '23 Nov 2026',
    attendance: '790 students',
    status: 'Completed',
  },
]

function AttendanceChart() {
  const peak = Math.max(...attendanceData.map((item) => item.value))

  return (
    <section className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
            Attendance Overview
          </h2>
          <p className="mt-1 text-xs text-muted">
            Illustrative weekly attendance activity
          </p>
        </div>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-xs font-medium text-muted"
        >
          This week
        </button>
      </div>

      <div className="mt-7 flex h-52 items-end justify-between gap-3 border-b border-line pb-2">
        {attendanceData.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex w-full flex-1 flex-col items-center justify-end">
              {item.value === peak && (
                <span className="mb-1 text-xs font-semibold text-brand-800">{item.value}%</span>
              )}
              <div
                className={`w-full rounded-t-xl transition-colors ${
                  item.value === peak
                    ? 'bg-brand-700'
                    : 'bg-brand-200 hover:bg-brand-400'
                }`}
                style={{ height: `${item.value}%` }}
                title={`${item.day}: ${item.value}%`}
              />
            </div>
            <span className="text-xs text-muted">{item.day}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function FacultyAttendance() {
  return (
    <section className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div>
        <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
          Attendance by Faculty
        </h2>
        <p className="mt-1 text-xs text-muted">
          Illustrative attendance percentages
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {faculties.map((faculty) => (
          <div key={faculty.name}>
            <div className="mb-2 flex justify-between gap-3">
              <span className="text-sm text-ink">
                {faculty.name}
              </span>
              <span className="text-sm font-semibold text-ink">
                {faculty.percentage}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-brand-50">
              <div
                className="h-full rounded-full bg-brand-600"
                style={{ width: `${faculty.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ActiveService() {
  return (
    <section className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
          Chapel Service
        </h2>
        <span className="rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">
          Upcoming
        </span>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
          <CalendarDays size={23} />
        </div>

        <div>
          <h3 className="font-semibold text-ink">
            Next Chapel Service
          </h3>
          <p className="mt-1 text-sm text-muted">
            Sunday Worship Service
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-line pt-4">
        <div className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays size={16} />
          6 December 2026
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock3 size={16} />
          Time to be announced
        </div>
      </div>

      <Link
        to="/admin/services"
        className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-brand-200 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
      >
        Manage Services
        <ArrowRight size={16} />
      </Link>
    </section>
  )
}

function RecentActivity() {
  return (
    <section className="rounded-2xl border border-line bg-surface shadow-card">
      <div className="flex items-center justify-between border-b border-line p-5">
        <div>
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
            Recent Chapel Activities
          </h2>
          <p className="mt-1 text-xs text-muted">
            Latest recorded service attendance
          </p>
        </div>

        <Link
          to="/admin/attendance"
          className="flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          View all
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="divide-y divide-line">
        {activities.map((activity, index) => (
          <div
            key={`${activity.date}-${index}`}
            className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-brand-50 p-2.5 text-brand-700">
                <ClipboardCheck size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold text-ink">
                  {activity.name}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {activity.date} · {activity.attendance}
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success">
              {activity.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function QuickActions() {
  const actions = [
    {
      label: 'Add Student',
      description: 'Register a student',
      icon: UserPlus,
      path: '/admin/students',
    },
    {
      label: 'Create Service',
      description: 'Schedule chapel service',
      icon: Plus,
      path: '/admin/services',
    },
    {
      label: 'View Reports',
      description: 'Attendance analytics',
      icon: FileBarChart,
      path: '/admin/reports',
    },
  ]

  return (
    <section className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
        Quick Actions
      </h2>

      <div className="mt-4 space-y-2">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <Link
              key={action.label}
              to={action.path}
              className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-brand-50"
            >
              <div className="rounded-lg bg-brand-50 p-2 text-brand-700">
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">
                  {action.label}
                </p>
                <p className="text-xs text-muted">
                  {action.description}
                </p>
              </div>

              <ArrowRight size={16} className="text-muted" />
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default function AdminDashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of chapel attendance and university activities."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        {stats.map((item) => (
          <StatCard
            key={item.label}
            label={item.label}
            value={item.value}
            description={item.description}
            icon={item.icon}
            trend={item.change}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <AttendanceChart />
          <FacultyAttendance />
        </div>

        <div className="space-y-5">
          <ActiveService />
          <QuickActions />
        </div>
      </div>

      <div className="mt-6">
        <RecentActivity />
      </div>
    </div>
  )
}
