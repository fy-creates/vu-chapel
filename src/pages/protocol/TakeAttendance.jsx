
import { useState } from 'react'
import {
  Camera,
  ScanFace,
  CheckCircle2,
  Users,
  ShieldCheck,
  Play,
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
  protocolServices,
  formatProtocolDate,
} from './protocolData'

export default function TakeAttendance() {
  const [selectedService, setSelectedService] = useState('')
  const [sessionStarted, setSessionStarted] = useState(false)
  const [recognizedStudent, setRecognizedStudent] = useState(null)
  const [markedStudents, setMarkedStudents] = useState([])
  const [demoIndex, setDemoIndex] = useState(0)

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

  const service = protocolServices.find(
    (item) => item.id === selectedService,
  )

  function startSession() {
    if (!selectedService) return

    setSessionStarted(true)
    setRecognizedStudent(null)
    setMarkedStudents([])
  }

  function simulateRecognition() {
    const nextStudent = demoStudents[demoIndex % demoStudents.length]

    const alreadyMarked = markedStudents.some(
      (item) => item.matricNumber === nextStudent.matricNumber,
    )

    setDemoIndex((current) => current + 1)

    if (alreadyMarked) {
      setRecognizedStudent({
        ...nextStudent,
        alreadyMarked: true,
      })
      return
    }

    setRecognizedStudent({
      ...nextStudent,
      alreadyMarked: false,
    })
  }

  function confirmAttendance() {
    if (!recognizedStudent || recognizedStudent.alreadyMarked) return

    setMarkedStudents((current) => [
      {
        ...recognizedStudent,
        time: new Date().toLocaleTimeString('en-NG', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...current,
    ])

    setRecognizedStudent(null)
  }

  function endSession() {
    setSessionStarted(false)
    setRecognizedStudent(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Take Attendance"
        description="Select a chapel service and manage its attendance scanning session."
      />

      <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 shrink-0 text-brand-700" size={20} />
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
        <div className="mb-4">
          <h2 className="font-bold text-ink">Select chapel service</h2>
          <p className="mt-1 text-sm text-muted">
            Choose the service for which you are taking attendance.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {protocolServices.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={sessionStarted}
              onClick={() => setSelectedService(item.id)}
              className={`rounded-xl border p-4 text-left transition ${
                selectedService === item.id
                  ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-100'
                  : 'border-line bg-white hover:border-brand-300'
              } disabled:cursor-not-allowed disabled:opacity-70`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-xs text-muted">{item.id}</p>
                </div>
                {selectedService === item.id && (
                  <CheckCircle2 className="text-brand-700" size={20} />
                )}
              </div>

              <div className="mt-4 space-y-2 text-xs text-muted">
                <p className="flex items-center gap-2">
                  <CalendarDays size={14} />
                  {formatProtocolDate(item.date)}
                </p>
                <p className="flex items-center gap-2">
                  <Clock3 size={14} />
                  {item.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={14} />
                  {item.venue}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {!sessionStarted ? (
            <Button onClick={startSession} disabled={!selectedService}>
              <Play size={16} />
              Start attendance session
            </Button>
          ) : (
            <Button variant="danger" onClick={endSession}>
              End session
            </Button>
          )}
          {sessionStarted && (
            <Badge variant="success">Session active</Badge>
          )}
        </div>
      </Card>

      {sessionStarted && service && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <p className="text-sm text-muted">Students marked present</p>
              <p className="mt-2 text-3xl font-bold text-ink">
                {markedStudents.length}
              </p>
            </Card>
            <Card>
              <p className="text-sm text-muted">Selected service</p>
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
                  The camera and live recognition service will be connected
                  through the backend API. You can preview the interface
                  using simulated student scans.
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
                      <Badge variant="success">Demo recognition result</Badge>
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

                  {recognizedStudent.alreadyMarked ? (
                    <p className="mt-4 text-sm text-danger">
                      This student has already been marked present in this
                      demo session.
                    </p>
                  ) : (
                    <Button className="mt-5 w-full" onClick={confirmAttendance}>
                      <CheckCircle2 size={16} />
                      Confirm attendance
                    </Button>
                  )}
                </div>
              )}
            </Card>

            <Card className="xl:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-ink">Session attendance</h2>
                  <p className="mt-1 text-sm text-muted">
                    Successfully confirmed scans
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
                    Confirm a recognised student to see them here.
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
                        <p className="mt-1 text-xs text-muted">{item.time}</p>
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
        Demonstration only: simulated scans and attendance confirmations are
        stored in temporary page state. They are not sent to the university
        attendance database.
      </p>
    </div>
  )
}
