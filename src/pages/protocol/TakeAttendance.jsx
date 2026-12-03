import { useEffect, useState } from 'react'
import {
  Camera,
  ScanFace,
  Users,
  ShieldCheck,
  RotateCcw,
  CalendarDays,
  Clock3,
  MapPin,
  UserRound,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'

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

      <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 shrink-0 text-brand-700"
            size={20}
          />
          <div>
            <p className="text-sm font-semibold text-brand-900">
              Protocol access restrictions
            </p>
            <p className="mt-1 text-sm text-brand-800">
              Protocol officers can record successful student recognition
              only. Attendance corrections and record modifications are
              reserved for administrators.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <h2 className="font-bold text-ink">Attendance session</h2>
              {sessionOpen ? (
                <Badge variant="success">Open now</Badge>
              ) : currentSession.state === 'upcoming' ? (
                <Badge variant="primary">Upcoming</Badge>
              ) : (
                <Badge variant="neutral">Unavailable</Badge>
              )}
            </div>

            {service ? (
              <>
                <p className="font-semibold text-ink">{service.title}</p>
                <div className="mt-2 space-y-2 text-sm text-muted">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={15} />
                    {formatServiceDate(service.date)}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    <p className="flex items-center gap-2">
                      <Clock3 size={15} />
                      Opens: {formatServiceTime(service.attendanceStartTime)}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock3 size={15} />
                      Closes: {formatServiceTime(service.attendanceEndTime)}
                    </p>
                  </div>

                  <p className="flex items-center gap-2">
                    <MapPin size={15} />
                    {service.venue}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted">
                No upcoming attendance session is currently available.
              </p>
            )}
          </div>

          {sessionOpen && (
            <Badge variant="success">Scanner enabled</Badge>
          )}
        </div>

        {!sessionOpen && currentSession.state === 'upcoming' && service && (
          <p className="mt-4 rounded-lg bg-brand-50 p-3 text-sm text-brand-800">
            Attendance opens at{' '}
            <strong>
              {formatServiceTime(service.attendanceStartTime)}
            </strong>
            {' and closes at '}
            <strong>
              {formatServiceTime(service.attendanceEndTime)}
            </strong>.
          </p>
        )}

        {!sessionOpen && currentSession.state === 'closed' && (
          <p className="mt-4 rounded-lg bg-page p-3 text-sm text-muted">
            Attendance scanning is unavailable because there is no active
            or upcoming session.
          </p>
        )}
      </Card>

      {sessionOpen && service && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <p className="text-sm text-muted">Students marked present</p>
              <p className="mt-2 text-3xl font-bold text-ink">
                {markedStudents.length}
              </p>
            </Card>

            <Card>
              <p className="text-sm text-muted">Active service</p>
              <p className="mt-2 font-bold text-ink">{service.title}</p>
              <p className="mt-1 text-xs text-muted">{service.id}</p>
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-5">
            <Card className="xl:col-span-3">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-ink">Student recognition</h2>
                  <p className="mt-1 text-sm text-muted">
                    Recognition interface preview
                  </p>
                </div>
                <Badge variant="primary">Demo mode</Badge>
              </div>

              <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-page p-6 text-center">
                <div className="mb-4 rounded-full bg-brand-100 p-5 text-brand-700">
                  <ScanFace size={42} />
                </div>

                <h3 className="font-semibold text-ink">
                  Facial recognition is not connected
                </h3>

                <p className="mt-2 max-w-sm text-sm text-muted">
                  Live camera recognition will be connected through the
                  backend API. You can test the attendance workflow using
                  simulated student scans.
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button onClick={simulateRecognition}>
                    <Camera size={16} />
                    Simulate student scan
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setRecognizedStudent(null)}
                    disabled={!recognizedStudent}
                  >
                    <RotateCcw size={15} />
                    Reset result
                  </Button>
                </div>
              </div>

              {recognizedStudent && (
                <div className="mt-5 rounded-xl border border-line p-4">
                  <div className="flex items-center gap-2">
                    {recognizedStudent.alreadyMarked ? (
                      <Badge variant="danger">Already marked</Badge>
                    ) : (
                      <Badge variant="success">Marked present</Badge>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <UserRound size={27} />
                    </div>
                    <div>
                      <h3 className="font-bold text-ink">
                        {recognizedStudent.name}
                      </h3>
                      <p className="text-sm text-muted">
                        {recognizedStudent.matricNumber}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-muted">Department</p>
                      <p className="mt-1 font-medium text-ink">
                        {recognizedStudent.department}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Level</p>
                      <p className="mt-1 font-medium text-ink">
                        {recognizedStudent.level}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-muted">
                    {recognizedStudent.alreadyMarked
                      ? 'This student has already been marked present for this service.'
                      : 'Attendance was recorded automatically in this demo session.'}
                  </p>
                </div>
              )}
            </Card>

            <Card className="xl:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-ink">Session attendance</h2>
                  <p className="mt-1 text-sm text-muted">
                    Successfully recorded scans
                  </p>
                </div>
                <Users className="text-brand-700" size={21} />
              </div>

              {markedStudents.length === 0 ? (
                <div className="py-10 text-center">
                  <Users className="mx-auto text-muted" size={30} />
                  <p className="mt-3 text-sm font-medium text-ink">
                    No students marked yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Successfully simulated scans will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {markedStudents.map((item) => (
                    <div
                      key={item.matricNumber}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted">
                          {item.matricNumber}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {item.time}
                        </p>
                      </div>
                      <Badge variant="success">Present</Badge>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </>
      )}

      <p className="text-xs text-muted">
        Demonstration only: simulated attendance is stored temporarily in
        page state. It is not saved to the university attendance database.
        Live facial recognition and authoritative session enforcement
        require backend integration.
      </p>
    </div>
  )
}

