import { useMemo, useState } from 'react'
import {
  CalendarDays,
  Clock3,
  ClipboardList,
  MapPin,
  Search,
  Users,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import { protocolHistoryRecords } from './protocolData'
import { formatProtocolDate, formatProtocolTime } from './protocolData'

function SummaryCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
        </div>

        <div className="rounded-xl bg-brand-100 p-3 text-brand-700">
          <Icon size={21} />
        </div>
      </div>
    </div>
  )
}

function CompletedBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
      Completed
    </span>
  )
}

function AttendanceWindow({ service }) {
  return (
    <div className="flex items-center gap-1.5 whitespace-nowrap text-sm text-muted">
      <Clock3 size={15} />
      {formatProtocolTime(service.attendanceStartTime)}
      {' – '}
      {formatProtocolTime(service.attendanceEndTime)}
    </div>
  )
}

export default function ProtocolHistory() {
  const [search, setSearch] = useState('')
  const [serviceType, setServiceType] = useState('all')

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase()

    return [...protocolHistoryRecords]
      .filter((service) => {
        const matchesSearch =
          `${service.title} ${service.venue} ${service.serviceType}`
            .toLowerCase()
            .includes(query)

        const matchesType =
          serviceType === 'all' || service.serviceType === serviceType

        return matchesSearch && matchesType
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [search, serviceType])

  const totalStudentsRecorded = protocolHistoryRecords.reduce(
    (total, service) => total + service.studentsRecorded,
    0,
  )

  const averageAttendance = protocolHistoryRecords.length
    ? Math.round(totalStudentsRecorded / protocolHistoryRecords.length)
    : 0

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance History"
        description="Review completed chapel attendance sessions and their recorded attendance."
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          label="Completed sessions"
          value={protocolHistoryRecords.length}
          icon={ClipboardList}
        />

        <SummaryCard
          label="Students recorded"
          value={totalStudentsRecorded.toLocaleString('en-NG')}
          icon={Users}
        />

        <SummaryCard
          label="Average per session"
          value={averageAttendance.toLocaleString('en-NG')}
          icon={CalendarDays}
        />
      </section>

      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="border-b border-line p-5">
          <div>
            <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Completed sessions</h2>
            <p className="mt-1 text-sm text-muted">
              Showing {filteredRecords.length} of {protocolHistoryRecords.length} sessions
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search service or venue..."
                aria-label="Search attendance sessions"
                className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10"
              />
            </div>

            <select
              value={serviceType}
              onChange={(event) => setServiceType(event.target.value)}
              aria-label="Filter by service type"
              className="rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand-500"
            >
              <option value="all">All service types</option>
              <option value="Sunday Service">Sunday Service</option>
              <option value="Midweek Service">Midweek Service</option>
              <option value="Special Event">Special Event</option>
            </select>
          </div>
        </div>

        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-sm max-md:block" role="table">
            <thead className="border-b border-line bg-brand-50/70 text-xs font-semibold text-brand-900 max-md:sr-only" role="rowgroup">
              <tr role="row">
                <th className="px-5 py-4 font-semibold" role="columnheader">Service</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Date</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Attendance window</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Students recorded</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-line max-md:block max-md:space-y-3 max-md:divide-y-0 max-md:p-3" role="rowgroup">
              {filteredRecords.map((service) => (
                <tr key={service.id} className="transition hover:bg-page/60 max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card" role="row">
                  <td className="px-5 py-4 max-md:mb-1 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pb-3 max-md:pt-0" role="cell">
                    <p className="font-semibold text-ink">{service.title}</p>
                    <p className="mt-1 text-xs text-muted">{service.serviceType}</p>
                    <p className="mt-1 text-xs text-muted">{service.venue}</p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-muted max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Date">
                    {formatProtocolDate(service.date)}
                  </td>

                  <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Attendance window">
                    <AttendanceWindow service={service} />
                  </td>

                  <td className="px-5 py-4 font-semibold text-ink max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Students recorded">
                    {service.studentsRecorded.toLocaleString('en-NG')}
                  </td>

                  <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Status">
                    <CompletedBadge />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-line sm:hidden">
          {filteredRecords.map((service) => (
            <article key={service.id} className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-ink">{service.title}</h3>
                  <p className="mt-1 text-xs text-muted">{service.serviceType}</p>
                </div>
                <CompletedBadge />
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} />
                  {formatProtocolDate(service.date)}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock3 size={14} />
                  {formatProtocolTime(service.attendanceStartTime)}
                  {' – '}
                  {formatProtocolTime(service.attendanceEndTime)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <MapPin size={14} />
                  {service.venue}
                </span>

                <span className="text-sm font-semibold text-ink">
                  {service.studentsRecorded.toLocaleString('en-NG')} students
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="px-5 py-12 text-center">
            <Search size={28} className="mx-auto text-muted" />
            <p className="mt-3 font-semibold text-ink">No sessions found</p>
            <p className="mt-1 text-sm text-muted">
              Try another search term or service type.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setServiceType('all')
              }}
              className="mt-4 text-sm font-semibold text-brand-700 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <p className="text-xs text-muted">
        These are demonstration records for frontend testing. They are not verified university attendance records.
        Protocol Officers can review these records but cannot modify them.
      </p>
    </div>
  )
}
