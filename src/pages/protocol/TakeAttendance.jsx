import { useEffect, useState } from 'react'
import {
  Camera,
  CircleAlert,
  CircleCheck,
  Clock3,
  MapPin,
  CalendarDays,
  RotateCcw,
  ShieldCheck,
  Users,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import CameraPreview from '../../components/protocol/CameraPreview'

import {
  getServices,
  subscribeToServices,
  getCurrentAttendanceSession,
  formatServiceDate,
  formatServiceTime,
} from '../../data/serviceData'

const demoStudents = [
  {
    name: 'Daniel Okafor',
    matricNumber: 'VU/CSC/2023/001',
    department: 'Computer Science',
    level: '300 Level',
  },
  {
    name: 'Sarah Williams',
    matricNumber: 'VU/CSC/2022/014',
    department: 'Computer Science',
    level: '400 Level',
  },
  {
    name: 'Michael James',
    matricNumber: 'VU/ENG/2023/008',
    department: 'Engineering',
    level: '300 Level',
  },
]

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function SessionPill({ state }) {
  const base =
    'inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-sm font-semibold text-white'

  if (state === 'open') {
    return (
      <span className={base}>
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
        </span>
        Open now
      </span>
    )
  }

  return (
    <span className={base}>
      <Clock3 size={15} aria-hidden="true" />
      {state === 'upcoming' ? 'Upcoming' : 'Unavailable'}
    </span>
  )
}

function SessionFact({ icon: Icon, children }) {
  return (
    <p className="flex items-center gap-2 text-sm text-white/85">
      <Icon size={16} className="text-brand-300" aria-hidden="true" />
      {children}
    </p>
  )
}

function RecognitionResult({ student }) {
  const duplicate = student.alreadyMarked
  const StatusIcon = duplicate ? CircleAlert : CircleCheck

  return (
    <div
      className={`mt-5 animate-result-in rounded-2xl border p-5 motion-reduce:animate-none ${
        duplicate
          ? 'border-danger/25 bg-danger-soft'
          : 'border-success/25 bg-success-soft'
      }`}
    >
      <div
        className={`flex items-center gap-2 text-sm font-semibold ${
          duplicate ? 'text-danger' : 'text-success'
        }`}
      >
        <StatusIcon size={18} aria-hidden="true" />
        {duplicate ? 'Already marked' : 'Marked present'}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white font-display text-xl font-medium text-brand-800 shadow-sm">
          {getInitials(student.name)}
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-ink">
            {student.name}
          </h3>
          <p className="text-sm text-muted">{student.matricNumber}</p>
        </div>
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted">Department</dt>
          <dd className="mt-0.5 font-medium text-ink">{student.department}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Level</dt>
          <dd className="mt-0.5 font-medium text-ink">{student.level}</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-ink/80">
        {duplicate
          ? 'This student has already been marked present for this service.'
          : 'Attendance was recorded automatically in this demo session.'}
      </p>
    </div>
  )
}


export default function TakeAttendance() {
  const [services, setServices] = useState(() => getServices())
  const [now, setNow] = useState(() => new Date())
  const [markedByService, setMarkedByService] = useState({})
  const [recognizedStudent, setRecognizedStudent] = useState(null)
  const [demoIndex, setDemoIndex] = useState(0)

  useEffect(() => {
    function refreshData() {
      setServices(getServices())
      setNow(new Date())
    }

    const unsubscribe = subscribeToServices(refreshData)
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 5000)

    return () => {
      unsubscribe()
      window.clearInterval(timer)
    }
  }, [])

  const currentSession = getCurrentAttendanceSession(services, now)
  const service = currentSession.service
  const sessionOpen = currentSession.state === 'open'
  const markedStudents = service
    ? markedByService[service.id] || []
    : []

  function simulateRecognition() {
    if (!sessionOpen || !service) return

    const student = demoStudents[demoIndex % demoStudents.length]
    setDemoIndex((current) => current + 1)

    const alreadyMarked = markedStudents.some(
      (item) => item.matricNumber === student.matricNumber,
    )

    setRecognizedStudent({
      ...student,
      alreadyMarked,
    })

    if (alreadyMarked) return

    const attendanceRecord = {
      ...student,
      time: new Date().toLocaleTimeString('en-NG', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }

    setMarkedByService((current) => ({
      ...current,
      [service.id]: [
        attendanceRecord,
        ...(current[service.id] || []),
      ],
    }))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Take Attendance"
        description="The attendance scanner automatically detects the active chapel service."
      />

      {/* Session: status, timing and the running count in one place */}
      <section
        aria-labelledby="session-title"
        className="stage-glow relative isolate overflow-hidden rounded-3xl bg-brand-950 p-6 text-white sm:p-8"
      >
        <div
          aria-hidden="true"
          className="stage-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay"
        />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <SessionPill state={currentSession.state} />
              {sessionOpen && (
                <span className="text-sm font-semibold text-brand-200">Scanner enabled</span>
              )}
            </div>

            {service ? (
              <>
                <p className="mt-5 text-sm text-brand-200">Attendance session</p>
                <h2
                  id="session-title"
                  className="mt-1 font-display text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl"
                >
                  {service.title}
                </h2>

                <div className="mt-5 grid gap-2 sm:grid-cols-2 sm:gap-x-8">
                  <SessionFact icon={CalendarDays}>{formatServiceDate(service.date)}</SessionFact>
                  <SessionFact icon={MapPin}>{service.venue}</SessionFact>
                  <SessionFact icon={Clock3}>
                    Opens: {formatServiceTime(service.attendanceStartTime)}
                  </SessionFact>
                  <SessionFact icon={Clock3}>
                    Closes: {formatServiceTime(service.attendanceEndTime)}
                  </SessionFact>
                </div>
              </>
            ) : (
              <>
                <h2 id="session-title" className="mt-5 font-display text-3xl font-medium">
                  Attendance session
                </h2>
                <p className="mt-2 text-white/85">
                  No upcoming attendance session is currently available.
                </p>
              </>
            )}
          </div>

          {sessionOpen && service && (
            <div className="shrink-0 lg:text-right">
              <p
                aria-live="polite"
                className="font-display text-7xl font-medium leading-none tracking-[-0.03em] tabular-nums sm:text-8xl"
              >
                {markedStudents.length}
              </p>
              <p className="mt-2 text-sm text-brand-200">students marked present</p>
              <p className="mt-0.5 text-xs text-brand-300">{service.id}</p>
            </div>
          )}
        </div>

        {!sessionOpen && currentSession.state === 'upcoming' && service && (
          <p className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-white">
            Attendance opens at{' '}
            <strong>{formatServiceTime(service.attendanceStartTime)}</strong>
            {' and closes at '}
            <strong>{formatServiceTime(service.attendanceEndTime)}</strong>.
          </p>
        )}

        {!sessionOpen && currentSession.state === 'closed' && (
          <p className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-white">
            Attendance scanning is unavailable because there is no active or upcoming session.
          </p>
        )}
      </section>

      {sessionOpen && service && (
        <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          {/* Scanner */}
          <Card padding="p-5 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink">
                  Student recognition
                </h2>
                <p className="mt-1 text-sm text-muted">Recognition interface preview</p>
              </div>
              <Badge variant="primary">Demo mode</Badge>
            </div>

            <CameraPreview />

            <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
              <Button size="lg" onClick={simulateRecognition} className="w-full sm:w-auto">
                <Camera size={18} aria-hidden="true" />
                Simulate student scan
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => setRecognizedStudent(null)}
                disabled={!recognizedStudent}
                className="w-full sm:w-auto"
              >
                <RotateCcw size={16} aria-hidden="true" />
                Reset result
              </Button>
            </div>

            <div aria-live="polite">
              {recognizedStudent && <RecognitionResult student={recognizedStudent} />}
            </div>
          </Card>

          {/* Roll for this session */}
          <Card padding="p-5 sm:p-6" className="self-start">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink">
                  Session attendance
                </h2>
                <p className="mt-1 text-sm text-muted">Successfully recorded scans</p>
              </div>
              <Users className="text-brand-700" size={21} aria-hidden="true" />
            </div>

            {markedStudents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 px-6 py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Users size={22} aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-ink">No students marked yet</p>
                <p className="mt-1 text-sm text-muted">
                  Successfully simulated scans will appear here.
                </p>
              </div>
            ) : (
              <ol className="-mx-2 space-y-1">
                {markedStudents.map((item, index) => (
                  <li
                    key={item.matricNumber}
                    className={`flex items-center gap-3 rounded-xl px-2 py-2.5 ${
                      index === 0 ? 'bg-brand-50' : ''
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                      {getInitials(item.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                      <p className="truncate text-xs text-muted">
                        {item.matricNumber} · {item.time}
                      </p>
                    </div>
                    <Badge variant="success">Present</Badge>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </div>
      )}

      <div className="flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-brand-700" size={20} aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-brand-900">Protocol access restrictions</p>
          <p className="mt-1 text-sm text-brand-800">
            Protocol officers can record successful student recognition only. Attendance
            corrections and record modifications are reserved for administrators.
          </p>
        </div>
      </div>

      <p className="text-xs text-muted">
        Demonstration only: simulated attendance is stored temporarily in page state. It is not
        saved to the university attendance database. Live facial recognition and authoritative
        session enforcement require backend integration.
      </p>
    </div>
  )
}
