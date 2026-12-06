import { useMemo, useState } from 'react'
import { Download, FileBarChart, Users, UserCheck, UserX } from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { AttendanceDonut, ServiceTrendChart } from '../../components/reports/ReportCharts'

import { getAttendanceRecords } from '../../data/attendanceData'
import { getServices } from '../../data/serviceData'

function csvValue(value) {
  const text = String(value ?? '')
  return `"${text.replaceAll('"', '""')}"`
}

export default function Reports() {
  const [records] = useState(getAttendanceRecords)
  const [services] = useState(getServices)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [serviceFilter, setServiceFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesStart = !startDate || record.serviceDate >= startDate
      const matchesEnd = !endDate || record.serviceDate <= endDate
      const matchesService =
        serviceFilter === 'All' || record.serviceId === serviceFilter
      const matchesStatus =
        statusFilter === 'All' || record.status === statusFilter.toLowerCase()

      return matchesStart && matchesEnd && matchesService && matchesStatus
    })
  }, [records, startDate, endDate, serviceFilter, statusFilter])

  const presentCount = filteredRecords.filter(
    (record) => record.status === 'present',
  ).length

  const absentCount = filteredRecords.filter(
    (record) => record.status === 'absent',
  ).length

  const attendanceRate = filteredRecords.length
    ? Math.round((presentCount / filteredRecords.length) * 100)
    : 0

  const serviceSummary = useMemo(() => {
    const groups = new Map()

    filteredRecords.forEach((record) => {
      const key = record.serviceId || record.serviceTitle
      const current = groups.get(key) || {
        id: key,
        title: record.serviceTitle || 'Untitled service',
        date: record.serviceDate,
        present: 0,
        absent: 0,
      }

      if (record.status === 'present') current.present += 1
      if (record.status === 'absent') current.absent += 1

      groups.set(key, current)
    })

    return [...groups.values()].sort((a, b) => b.date.localeCompare(a.date))
  }, [filteredRecords])

  const facultySummary = useMemo(() => {
    const groups = new Map()

    filteredRecords.forEach((record) => {
      const faculty = record.faculty || 'Not specified'
      const current = groups.get(faculty) || { faculty, present: 0, absent: 0 }

      if (record.status === 'present') current.present += 1
      if (record.status === 'absent') current.absent += 1

      groups.set(faculty, current)
    })

    return [...groups.values()].sort(
      (a, b) => b.present + b.absent - (a.present + a.absent),
    )
  }, [filteredRecords])

  function exportCsv() {
    const headers = [
      'Record ID',
      'Student Name',
      'Matric Number',
      'Faculty',
      'Department',
      'Level',
      'Service',
      'Service Date',
      'Venue',
      'Status',
      'Time Recorded',
      'Recorded By',
    ]

    const rows = filteredRecords.map((record) => [
      record.id,
      record.studentName,
      record.matricNumber,
      record.faculty,
      record.department,
      record.level,
      record.serviceTitle,
      record.serviceDate,
      record.venue,
      record.status,
      record.timeRecorded,
      record.recordedBy,
    ])

    const csv = [headers, ...rows]
      .map((row) => row.map(csvValue).join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'vu-chapel-attendance-report.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  function clearFilters() {
    setStartDate('')
    setEndDate('')
    setServiceFilter('All')
    setStatusFilter('All')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Review attendance records and generate downloadable reports."
        action={
          <button
            type="button"
            onClick={exportCsv}
            disabled={filteredRecords.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        <StatCard
          label="Attendance records"
          value={filteredRecords.length}
          description="Records matching selected filters"
          icon={FileBarChart}
        />
        <StatCard
          label="Present"
          value={presentCount}
          description="Students marked present"
          icon={UserCheck}
        />
        <StatCard
          label="Absent"
          value={absentCount}
          description="Students marked absent"
          icon={UserX}
        />
        <StatCard
          label="Attendance rate"
          value={`${attendanceRate}%`}
          description="Present records divided by total"
          icon={Users}
        />
      </div>

      <Card>
        <div className="mb-4">
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Report filters</h2>
          <p className="mt-1 text-sm text-muted">
            Filter attendance records by date, service and attendance status.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor="startDate" className="text-sm font-medium text-ink">
              From date
            </label>
            <input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="endDate" className="text-sm font-medium text-ink">
              To date
            </label>
            <input
              id="endDate"
              type="date"
              min={startDate || undefined}
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="serviceFilter" className="text-sm font-medium text-ink">
              Chapel service
            </label>
            <select
              id="serviceFilter"
              value={serviceFilter}
              onChange={(event) => setServiceFilter(event.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
            >
              <option value="All">All services</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title} — {service.date}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="statusFilter" className="text-sm font-medium text-ink">
              Attendance status
            </label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
            >
              <option value="All">All statuses</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          className="mt-4 text-sm font-semibold text-brand-700 hover:underline"
        >
          Clear filters
        </button>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <ServiceTrendChart services={serviceSummary} />
        <AttendanceDonut present={presentCount} absent={absentCount} />
      </div>

      <Card padding="p-0" className="overflow-hidden">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Attendance by service</h2>
          <p className="mt-1 text-xs text-muted">
            Summary based on the filtered attendance records.
          </p>
        </div>

        {serviceSummary.length ? (
          <div className="overflow-x-auto">
            <table className="w-full md:min-w-[620px] text-left text-sm max-md:block" role="table">
              <thead className="border-b border-line bg-brand-50/70 text-xs font-semibold text-brand-900 max-md:sr-only" role="rowgroup">
                <tr role="row">
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Service</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Date</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Present</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Absent</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line max-md:block max-md:space-y-3 max-md:divide-y-0 max-md:p-3" role="rowgroup">
                {serviceSummary.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-brand-50/40 max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card" role="row">
                    <td className="px-5 py-4 font-medium text-ink max-md:mb-1 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pb-3 max-md:pt-0" role="cell">
                      {item.title}
                    </td>
                    <td className="px-5 py-4 text-muted max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Date">{item.date}</td>
                    <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Present">
                      <Badge variant="success">{item.present}</Badge>
                    </td>
                    <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Absent">
                      <Badge variant="danger">{item.absent}</Badge>
                    </td>
                    <td className="px-5 py-4 font-semibold text-ink max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Total">
                      {item.present + item.absent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-12 text-center text-sm text-muted">
            No attendance records match the selected filters.
          </p>
        )}
      </Card>

      <Card padding="p-0" className="overflow-hidden">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Attendance by faculty</h2>
          <p className="mt-1 text-xs text-muted">
            Breakdown using the faculty information on attendance records.
          </p>
        </div>

        {facultySummary.length ? (
          <div className="overflow-x-auto">
            <table className="w-full md:min-w-[480px] text-left text-sm max-md:block" role="table">
              <thead className="border-b border-line bg-brand-50/70 text-xs font-semibold text-brand-900 max-md:sr-only" role="rowgroup">
                <tr role="row">
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Faculty</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Present</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Absent</th>
                  <th className="px-5 py-3.5 font-semibold" role="columnheader">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line max-md:block max-md:space-y-3 max-md:divide-y-0 max-md:p-3" role="rowgroup">
                {facultySummary.map((item) => (
                  <tr key={item.faculty} className="transition-colors hover:bg-brand-50/40 max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card" role="row">
                    <td className="px-5 py-4 font-medium text-ink max-md:mb-1 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pb-3 max-md:pt-0" role="cell">
                      {item.faculty}
                    </td>
                    <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Present">{item.present}</td>
                    <td className="px-5 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Absent">{item.absent}</td>
                    <td className="px-5 py-4 font-semibold max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Total">
                      {item.present + item.absent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-10 text-center text-sm text-muted">
            No faculty data available for this report.
          </p>
        )}
      </Card>

      <p className="text-xs text-muted">
        Reports currently use demonstration attendance data stored in this
        browser. Figures will become authoritative when connected to the backend.
      </p>
    </div>
  )
}
