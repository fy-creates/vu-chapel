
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
    <div className="rounded-xl border border-[#eadfe9] bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#746273]">{label}</p>
          <p className="mt-2 text-2xl font-bold text-[#32102f]">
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
          iconClass="bg-[#fce7f3] text-[#a51c68]"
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
      <section className="overflow-hidden rounded-xl border border-[#eadfe9] bg-white">
        <div className="border-b border-[#eadfe9] p-5">
          <div>
            <h2 className="font-bold text-[#32102f]">
              Attendance records
            </h2>
            <p className="mt-1 text-sm text-[#746273]">
              {filteredServices.length} of {pastServices.length} records
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8999]"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search services or venue..."
                aria-label="Search attendance records"
                className="w-full rounded-lg border border-[#eadfe9] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#a51c68] focus:ring-2 focus:ring-[#a51c68]/10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by attendance status"
              className="rounded-lg border border-[#eadfe9] bg-white px-4 py-3 text-sm text-[#32102f] outline-none focus:border-[#a51c68]"
            >
              <option value="all">All statuses</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#fcf7fb] text-xs uppercase tracking-wide text-[#746273]">
              <tr>
                <th className="px-5 py-4 font-semibold">Service</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Time</th>
                <th className="px-5 py-4 font-semibold">Venue</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0e8ef]">
              {filteredServices.map((service) => (
                <tr key={service.id} className="transition hover:bg-[#fdfafd]">
                  <td className="px-5 py-4 font-semibold text-[#32102f]">
                    {service.title}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#746273]">
                    {formatServiceDate(service.date)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#746273]">
                    {service.time}
                  </td>
                  <td className="px-5 py-4 text-[#746273]">
                    {service.venue}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={service.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile records */}
        <div className="divide-y divide-[#f0e8ef] sm:hidden">
          {filteredServices.map((service) => (
            <article key={service.id} className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-[#32102f]">
                  {service.title}
                </h3>
                <StatusBadge status={service.status} />
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#746273]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} />
                  {formatServiceDate(service.date)}
                </span>
                <span>{service.time}</span>
              </div>

              <p className="text-xs text-[#746273]">{service.venue}</p>
            </article>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="px-5 py-12 text-center">
            <Search size={28} className="mx-auto text-[#b5a4b3]" />
            <p className="mt-3 font-semibold text-[#32102f]">
              No records found
            </p>
            <p className="mt-1 text-sm text-[#746273]">
              Try changing your search or attendance filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setStatusFilter('all')
              }}
              className="mt-4 text-sm font-semibold text-[#a51c68] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <p className="text-xs text-[#8b7b8b]">
        These are demonstration records, not verified university attendance data.
      </p>
    </div>
  )
}
