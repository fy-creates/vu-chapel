import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  CalendarDays,
  ClipboardCheck,
  Clock3,
  ArrowRight,
  AlertCircle,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { recentProtocolActivity } from './protocolData'

import {
  getServices,
  subscribeToServices,
  getAttendanceSessionState,
  getCurrentAttendanceSession,
  formatServiceDate,
  formatServiceTime,
} from '../../data/serviceData'

export default function ProtocolDashboard() {
  const [services, setServices] = useState(() => getServices())
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    function refreshData() {
      setServices(getServices())
      setNow(new Date())
    }

    const unsubscribe = subscribeToServices(refreshData)
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 15000)

    return () => {
      unsubscribe()
      window.clearInterval(timer)
    }
  }, [])

  const upcomingServices = services.filter(
    (service) => getAttendanceSessionState(service, now) === 'upcoming',
  )

  const currentSession = getCurrentAttendanceSession(services, now)

  return (
    <div>
      <PageHeader
        title="Protocol Dashboard"
        description="Manage chapel attendance sessions and monitor recent activity."
        action={
          <Link to="/protocol/attendance">
            <Button>
              <ClipboardCheck size={16} className="mr-2" />
              Take Attendance
            </Button>
          </Link>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Upcoming Services</p>
              <p className="mt-2 text-3xl font-bold text-ink">
                {upcomingServices.length}
              </p>
            </div>
            <CalendarDays className="text-primary" size={25} />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Recent Activity</p>
              <p className="mt-2 text-3xl font-bold text-ink">
                {recentProtocolActivity.length}
              </p>
            </div>
            <Clock3 className="text-primary" size={25} />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Your Role</p>
              <p className="mt-2 text-xl font-bold text-ink">Protocol</p>
            </div>
            <ClipboardCheck className="text-primary" size={25} />
          </div>
        </Card>
      </div>

      <Card className="mb-6 border-brand-200 bg-brand-50">
        <div className="flex gap-3">
          <AlertCircle className="mt-0.5 shrink-0 text-brand-700" size={20} />
          <div>
            <p className="font-semibold text-brand-900">Demo mode</p>
            <p className="mt-1 text-sm text-brand-800">
              This page currently uses sample data. Live student recognition
              and attendance recording will require backend integration.
            </p>
          </div>
        </div>
      </Card>

      <Card className="mb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Attendance session</h2>
              {currentSession.state === 'open' ? (
                <Badge variant="success">Open now</Badge>
              ) : currentSession.state === 'upcoming' ? (
                <Badge variant="primary">Upcoming</Badge>
              ) : (
                <Badge variant="neutral">Unavailable</Badge>
              )}
            </div>

            {currentSession.service ? (
              <>
                <p className="font-semibold text-ink">
                  {currentSession.service.title}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {formatServiceDate(currentSession.service.date)}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  <p>
                    Opens:{' '}
                    <span className="font-semibold text-ink">
                      {formatServiceTime(currentSession.service.attendanceStartTime)}
                    </span>
                  </p>
                  <p>
                    Closes:{' '}
                    <span className="font-semibold text-ink">
                      {formatServiceTime(currentSession.service.attendanceEndTime)}
                    </span>
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted">
                There are no upcoming attendance sessions.
              </p>
            )}
          </div>

          <Link to="/protocol/attendance">
            <Button>
              <ClipboardCheck size={16} />
              {currentSession.state === 'open'
                ? 'Open attendance scanner'
                : 'View attendance session'}
            </Button>
          </Link>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Upcoming Services</h2>
            <CalendarDays size={19} className="text-muted" />
          </div>

          <div className="space-y-4">
            {upcomingServices.length ? (
              upcomingServices.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between gap-3 border-b border-line pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-ink">{service.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {formatServiceDate(service.date)}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <span>
                        Opens: {formatServiceTime(service.attendanceStartTime)}
                      </span>
                      <span>
                        Closes: {formatServiceTime(service.attendanceEndTime)}
                      </span>
                    </div>
                  </div>
                  <Badge variant="primary">Upcoming</Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted">No upcoming services.</p>
            )}
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">Recent Scan Activity</h2>
            <Clock3 size={19} className="text-muted" />
          </div>

          <div className="space-y-4">
            {recentProtocolActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start justify-between gap-3 border-b border-line pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <p className="font-medium text-ink">{activity.name}</p>
                  <p className="mt-1 text-sm text-muted">
                    {activity.service} · {activity.time}
                  </p>
                </div>
                <Badge variant="success">Present</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 flex justify-end">
        <Link
          to="/protocol/attendance"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Open attendance page <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}
