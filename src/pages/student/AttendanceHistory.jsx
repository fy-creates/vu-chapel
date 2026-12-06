
import { useMemo, useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  CircleX,
  ClipboardList,
  Search,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import {
  pastServices,
  attendanceStats,
  formatServiceDate,
} from '../../data/studentData'

function SummaryCard({ label, value, icon: Icon, iconClass }) {
  return (
    <div className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#6b6578]">{label}</p>
          <p className="mt-2 text-2xl font-bold text-[#1f1b2d]">
            {value}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const isPresent = status === 'present'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        isPresent
          ? 'bg-green-50 text-green-700'
          : 'bg-red-50 text-red-700'
      }`}
    >
      {isPresent ? <CheckCircle2 size={14} /> : <CircleX size={14} />}
      {isPresent ? 'Present' : 'Absent'}
    </span>
  )
}

export default function AttendanceHistory() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredServices = useMemo(() => {
    return [...pastServices]
      .filter((service) => {
        const matchesSearch = `${service.title} ${service.venue}`
          .toLowerCase()
          .includes(search.toLowerCase().trim())

        const matchesStatus =
          statusFilter === 'all' || service.status === statusFilter

        return matchesSearch && matchesStatus
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [search, statusFilter])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance History"
        description="Review your attendance records for previous chapel services."
      />

      {/* Summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Total services"
          value={attendanceStats.total}
          icon={ClipboardList}
          iconClass="bg-[#f3e8ff] text-[#6d28d9]"
        />

        <SummaryCard
          label="Present"
          value={attendanceStats.present}
          icon={CheckCircle2}
          iconClass="bg-green-50 text-green-700"
        />

        <SummaryCard
          label="Absent"
          value={attendanceStats.absent}
          icon={CircleX}
          iconClass="bg-red-50 text-red-700"
        />
      </section>

      {/* Records */}
      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="border-b border-[#eae6f0] p-5">
          <div>
            <h2 className="font-bold text-[#1f1b2d]">
              Attendance records
            </h2>
            <p className="mt-1 text-sm text-[#6b6578]">
              {filteredServices.length} of {pastServices.length} records
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6578]"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search services or venue..."
                aria-label="Search attendance records"
                className="w-full rounded-lg border border-[#eae6f0] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#6d28d9] focus:ring-2 focus:ring-[#6d28d9]/10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by attendance status"
              className="rounded-lg border border-[#eae6f0] bg-white px-4 py-3 text-sm text-[#1f1b2d] outline-none focus:border-[#6d28d9]"
            >
              <option value="all">All statuses</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-sm max-md:block" role="table">
            <thead className="border-b border-line bg-brand-50/70 text-xs font-semibold text-brand-900 max-md:sr-only" role="rowgroup">
              <tr role="row">
                <th className="px-5 py-4 font-semibold" role="columnheader">Service</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Date</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Time</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Venue</th>
                <th className="px-5 py-4 font-semibold" role="columnheader">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#eae6f0] max-md:block max-md:space-y-3 max-md:divide-y-0 max-md:p-3" role="rowgroup">
              {filteredServices.map((service) => (
                <tr key={service.id} className="transition hover:bg-[#faf9fc] max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card" role="row">
                  <td className="px-5 py-4 font-semibold text-[#1f1b2d] max-md:mb-1 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pb-3 max-md:pt-0" role="cell">
                    {service.title}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#6b6578] max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Date">
                    {formatServiceDate(service.date)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#6b6578] max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Time">
                    {service.time}
                  </td>
                  <td className="px-5 py-4 text-[#6b6578] max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Venue">
                    {service.venue}
                  </td>
                  <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Status">
                    <StatusBadge status={service.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile records */}
        <div className="divide-y divide-[#eae6f0] sm:hidden">
          {filteredServices.map((service) => (
            <article key={service.id} className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-[#1f1b2d]">
                  {service.title}
                </h3>
                <StatusBadge status={service.status} />
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#6b6578]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} />
                  {formatServiceDate(service.date)}
                </span>
                <span>{service.time}</span>
              </div>

              <p className="text-xs text-[#6b6578]">{service.venue}</p>
            </article>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="px-5 py-12 text-center">
            <Search size={28} className="mx-auto text-[#a39bb3]" />
            <p className="mt-3 font-semibold text-[#1f1b2d]">
              No records found
            </p>
            <p className="mt-1 text-sm text-[#6b6578]">
              Try changing your search or attendance filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setStatusFilter('all')
              }}
              className="mt-4 text-sm font-semibold text-[#6d28d9] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <p className="text-xs text-[#6b6578]">
        These are demonstration records, not verified university attendance data.
      </p>
    </div>
  )
}
