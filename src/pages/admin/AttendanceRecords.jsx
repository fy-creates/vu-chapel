
import { useEffect, useMemo, useState } from 'react'

import {
  Search,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Eye,
  Pencil,
  History,
  X,
  CalendarDays,
  Clock3,
  AlertCircle,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'

import {
  getAttendanceRecords,
  saveAttendanceRecords,
  getAttendanceAuditLogs,
  saveAttendanceAuditLogs,
} from '../../data/attendanceData'

function formatDate(date) {
  if (!date) return '—'

  return new Date(`${date}T12:00:00`).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatDateTime(date) {
  if (!date) return '—'

  return new Date(date).toLocaleString('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function StatusBadge({ status }) {
  return (
    <Badge variant={status === 'present' ? 'success' : 'danger'}>
      {status === 'present' ? 'Present' : 'Absent'}
    </Badge>
  )
}

function RecordDetails({ record, onClose, onCorrect }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <h2 className="text-lg font-bold text-ink">
              Attendance details
            </h2>
            <p className="mt-1 text-sm text-muted">{record.id}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-muted hover:bg-page"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div>
            <p className="font-semibold text-ink">{record.studentName}</p>
            <p className="mt-1 text-sm text-muted">
              {record.matricNumber}
            </p>
            <p className="mt-1 text-sm text-muted">
              {record.department} · {record.level} Level
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted">Attendance status</p>
              <div className="mt-2">
                <StatusBadge status={record.status} />
              </div>
            </div>

            <div>
              <p className="text-xs text-muted">Record ID</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {record.id}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted">Service</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {record.serviceTitle}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted">Service date</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {formatDate(record.serviceDate)}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted">Venue</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {record.venue}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted">Recorded time</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {record.timeRecorded || 'Not captured'}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted">Recorded by</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {record.recordedBy}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted">Record source</p>
              <p className="mt-2 text-sm font-medium text-ink">
                {record.source}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-brand-50 p-3 text-sm text-brand-900">
            This is a demonstration attendance record. Live protocol
            attendance will require backend integration.
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-line pt-4 sm:flex-row">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>

            <Button onClick={() => onCorrect(record)}>
              <Pencil size={16} />
              Correct record
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CorrectionModal({ record, onClose, onSave }) {
  const [status, setStatus] = useState(record.status)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (status === record.status) {
      setError('Choose a different attendance status.')
      return
    }

    if (!reason.trim()) {
      setError('A correction reason is required.')
      return
    }

    onSave(record, status, reason.trim())
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <h2 className="text-lg font-bold text-ink">
              Correct attendance
            </h2>
            <p className="mt-1 text-sm text-muted">
              {record.studentName} · {record.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close correction form"
            className="rounded-lg p-2 text-muted hover:bg-page"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="rounded-lg bg-brand-50 p-3 text-sm text-brand-800">
            <div className="flex gap-2">
              <AlertCircle size={18} className="shrink-0" />
              <p>
                This action changes an attendance record. The previous
                status, new status and correction reason will be saved
                in the audit history.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-ink">
              Current status
            </p>
            <StatusBadge status={record.status} />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="correctedStatus"
              className="block text-sm font-medium text-ink"
            >
              New attendance status
            </label>

            <select
              id="correctedStatus"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-600/15"
            >
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="correctionReason"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Reason for correction
            </label>

            <textarea
              id="correctionReason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain why this attendance record needs correction..."
              rows={4}
              required
              className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-600/15"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-danger-soft p-3 text-sm text-danger">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-line pt-4 sm:flex-row">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">
              Save correction
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function AttendanceRecords() {
  const [records, setRecords] = useState(getAttendanceRecords)
  const [auditLogs, setAuditLogs] = useState(getAttendanceAuditLogs)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [serviceFilter, setServiceFilter] = useState('All')
  const [dateFilter, setDateFilter] = useState('')

  const [selectedRecord, setSelectedRecord] = useState(null)
  const [correctingRecord, setCorrectingRecord] = useState(null)

  useEffect(() => {
    saveAttendanceRecords(records)
  }, [records])

  useEffect(() => {
    saveAttendanceAuditLogs(auditLogs)
  }, [auditLogs])

  const services = useMemo(
    () => [
      ...new Set(records.map((record) => record.serviceTitle)),
    ],
    [records],
  )

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase()

    return records.filter((record) => {
      const matchesSearch =
        !query ||
        record.studentName.toLowerCase().includes(query) ||
        record.matricNumber.toLowerCase().includes(query) ||
        record.serviceTitle.toLowerCase().includes(query) ||
        record.id.toLowerCase().includes(query)

      const matchesStatus =
        statusFilter === 'All' || record.status === statusFilter

      const matchesService =
        serviceFilter === 'All' || record.serviceTitle === serviceFilter

      const matchesDate =
        !dateFilter || record.serviceDate === dateFilter

      return (
        matchesSearch &&
        matchesStatus &&
        matchesService &&
        matchesDate
      )
    })
  }, [records, search, statusFilter, serviceFilter, dateFilter])

  const presentCount = records.filter(
    (record) => record.status === 'present',
  ).length

  const absentCount = records.filter(
    (record) => record.status === 'absent',
  ).length

  const attendanceRate = records.length
    ? Math.round((presentCount / records.length) * 100)
    : 0

  function handleCorrection(record, newStatus, reason) {
    const correctedAt = new Date().toISOString()

    const updatedRecord = {
      ...record,
      status: newStatus,
      correctedAt,
    }

    const auditEntry = {
      id: `AUD-${Date.now()}`,
      recordId: record.id,
      studentName: record.studentName,
      matricNumber: record.matricNumber,
      serviceTitle: record.serviceTitle,
      oldStatus: record.status,
      newStatus,
      reason,
      correctedBy: 'Administrator (demo)',
      correctedAt,
    }

    setRecords((current) =>
      current.map((item) =>
        item.id === record.id ? updatedRecord : item,
      ),
    )

    setAuditLogs((current) => [auditEntry, ...current])

    setCorrectingRecord(null)
    setSelectedRecord(null)
  }

  function clearFilters() {
    setSearch('')
    setStatusFilter('All')
    setServiceFilter('All')
    setDateFilter('')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Records"
        description="View student attendance and manage attendance record corrections."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        <StatCard
          label="Total records"
          value={records.length}
          description="All recorded service attendance"
          icon={ClipboardList}
        />

        <StatCard
          label="Present"
          value={presentCount}
          description="Students marked present"
          icon={CheckCircle2}
        />

        <StatCard
          label="Absent"
          value={absentCount}
          description="Students marked absent"
          icon={XCircle}
        />

        <StatCard
          label="Attendance rate"
          value={`${attendanceRate}%`}
          description="Present records against total"
          icon={CalendarDays}
        />
      </div>

      <Card className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Attendance records</h2>
          <p className="mt-1 text-sm text-muted">
            Search, filter and review student attendance records.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search student or record..."
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-600/15"
            />
          </div>

          <select
            value={serviceFilter}
            onChange={(event) => setServiceFilter(event.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
          >
            <option value="All">All services</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
          >
            <option value="All">All statuses</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>

          <input
            type="date"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
            aria-label="Filter by service date"
            className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            Showing {filteredRecords.length} of {records.length} records
          </p>

          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full md:min-w-[850px] text-left max-md:block" role="table">
            <thead className="max-md:sr-only" role="rowgroup">
              <tr className="border-b border-line bg-brand-50/70 text-xs font-semibold text-brand-900" role="row">
                <th className="px-3 py-3.5 font-semibold" role="columnheader">Student</th>
                <th className="px-3 py-3.5 font-semibold" role="columnheader">Service</th>
                <th className="px-3 py-3.5 font-semibold" role="columnheader">Date</th>
                <th className="px-3 py-3.5 font-semibold" role="columnheader">Status</th>
                <th className="px-3 py-3.5 font-semibold" role="columnheader">Recorded time</th>
                <th className="px-3 py-3 text-right font-semibold" role="columnheader">Actions</th>
              </tr>
            </thead>

            <tbody className="max-md:block max-md:space-y-3 max-md:divide-y-0 max-md:p-3" role="rowgroup">
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-line last:border-0 hover:bg-page/70 max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card"
                 role="row">
                  <td className="px-3 py-4 max-md:mb-1 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pb-3 max-md:pt-0" role="cell">
                    <p className="text-sm font-semibold text-ink">
                      {record.studentName}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {record.matricNumber}
                    </p>
                  </td>

                  <td className="px-3 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Service">
                    <p className="text-sm font-medium text-ink">
                      {record.serviceTitle}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {record.id}
                    </p>
                  </td>

                  <td className="px-3 py-4 text-sm text-muted max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Date">
                    {formatDate(record.serviceDate)}
                  </td>

                  <td className="px-3 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Status">
                    <StatusBadge status={record.status} />
                  </td>

                  <td className="px-3 py-4 text-sm text-muted max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)]" role="cell" data-label="Recorded time">
                    {record.timeRecorded || '—'}
                  </td>

                  <td className="px-3 py-4 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:text-left max-md:before:text-xs max-md:before:font-semibold max-md:before:text-muted max-md:before:content-[attr(data-label)] max-md:justify-end max-md:before:content-none" role="cell" data-label="Actions">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setSelectedRecord(record)}
                        aria-label="View attendance record"
                        className="rounded-lg p-2 text-muted hover:bg-brand-50 hover:text-brand-700"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setCorrectingRecord(record)}
                        aria-label="Correct attendance record"
                        className="rounded-lg p-2 text-muted hover:bg-brand-50 hover:text-brand-700"
                      >
                        <Pencil size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr className="max-md:block max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-4 max-md:shadow-card" role="row">
                  <td colSpan={6} className="px-3 py-12 text-center max-md:block" role="cell">
                    <ClipboardList
                      size={30}
                      className="mx-auto text-muted"
                    />
                    <p className="mt-3 font-medium text-ink">
                      No attendance records found
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-brand-50 p-3 text-brand-700">
            <History size={21} />
          </div>

          <div>
            <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
              Correction audit history
            </h2>
            <p className="mt-1 text-sm text-muted">
              A history of attendance changes made by administrators.
            </p>
          </div>
        </div>

        {auditLogs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line px-4 py-8 text-center">
            <History size={25} className="mx-auto text-muted" />
            <p className="mt-3 text-sm font-medium text-ink">
              No corrections have been made
            </p>
            <p className="mt-1 text-xs text-muted">
              When an administrator corrects a record, the change will
              appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-line p-4"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {log.studentName}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {log.matricNumber} · {log.serviceTitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={log.oldStatus} />
                    <span className="text-xs text-muted">→</span>
                    <StatusBadge status={log.newStatus} />
                  </div>
                </div>

                <div className="mt-3 rounded-lg bg-page p-3">
                  <p className="text-xs font-semibold text-muted">
                    Correction reason
                  </p>
                  <p className="mt-1 text-sm text-ink">{log.reason}</p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                  <span>{log.correctedBy}</span>
                  <span>{formatDateTime(log.correctedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50 p-4">
        <Clock3 size={19} className="mt-0.5 shrink-0 text-brand-700" />
        <div>
          <p className="text-sm font-semibold text-brand-900">
            Demonstration data
          </p>
          <p className="mt-1 text-sm text-brand-800">
            These records are stored in this browser only. They are not
            connected to the protocol scanner or a central database.
            Backend integration is required for shared, authoritative
            attendance records and secure administrator audit logs.
          </p>
        </div>
      </div>

      {selectedRecord && (
        <RecordDetails
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
          onCorrect={(record) => {
            setSelectedRecord(null)
            setCorrectingRecord(record)
          }}
        />
      )}

      {correctingRecord && (
        <CorrectionModal
          record={correctingRecord}
          onClose={() => setCorrectingRecord(null)}
          onSave={handleCorrection}
        />
      )}
    </div>
  )
}
