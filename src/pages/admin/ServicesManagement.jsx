import { useState } from 'react'
import {
  CalendarDays,
  MapPin,
  Plus,
  Pencil,
  Ban,
  RotateCcw,
  X,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

import {
  getServices,
  saveServices,
  getServiceStatus,
  getWeekday,
  formatServiceDate,
  formatServiceTime,
} from '../../data/serviceData'

const emptyForm = {
  title: '',
  serviceType: '',
  date: '',
  venue: '',
  attendanceStartTime: '',
  attendanceEndTime: '',
}

const serviceTypes = [
  'Sunday Service',
  'Midweek Service',
  'Special Event',
]

function StatusBadge({ status }) {
  const variant = {
    Scheduled: 'primary',
    Completed: 'success',
    Cancelled: 'danger',
  }[status] || 'neutral'

  return <Badge variant={variant}>{status}</Badge>
}

function TypeBadge({ type }) {
  return <Badge variant="neutral">{type}</Badge>
}

function ServiceForm({
  initialValues,
  services,
  editingId,
  onSave,
  onClose,
}) {
  const [form, setForm] = useState({
    ...emptyForm,
    ...initialValues,
  })
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.serviceType) {
      setError('Please select a service type.')
      return
    }

    const day = form.date
      ? new Date(`${form.date}T12:00:00`).getDay()
      : -1

    if (form.serviceType === 'Sunday Service' && day !== 0) {
      setError('Sunday Services can only be scheduled on Sundays.')
      return
    }

    if (
      form.serviceType === 'Midweek Service' &&
      (day < 1 || day > 5)
    ) {
      setError('Midweek Services can only be scheduled Monday to Friday.')
      return
    }

    if (form.attendanceEndTime <= form.attendanceStartTime) {
      setError('Attendance closing time must be later than its opening time.')
      return
    }

    if (form.serviceType === 'Midweek Service') {
      const sameDateServices = services.filter(
        (service) =>
          service.id !== editingId &&
          service.date === form.date &&
          service.serviceType === 'Midweek Service' &&
          service.status !== 'Cancelled',
      )

      if (day === 5 && sameDateServices.length >= 2) {
        setError('Friday can have a maximum of two Midweek Services.')
        return
      }
    }

    onSave(form)
  }

  const weekday = getWeekday(form.date)

  return (
    <Card className="mb-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
            {initialValues.id ? 'Edit chapel service' : 'Create chapel service'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            Enter the service details and attendance window.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close service form"
          className="rounded-lg p-2 text-muted hover:bg-page hover:text-ink"
        >
          <X size={19} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="service-title"
            name="title"
            label="Service name"
            placeholder="e.g. Service 1"
            value={form.title}
            onChange={updateField}
            required
          />

          <Input
            id="service-venue"
            name="venue"
            label="Venue"
            placeholder="e.g. University Chapel"
            value={form.venue}
            onChange={updateField}
            required
          />

          <div>
            <label
              htmlFor="service-type"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Service type
            </label>
            <select
              id="service-type"
              name="serviceType"
              value={form.serviceType}
              onChange={updateField}
              required
              className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink"
            >
              <option value="">Select service type</option>
              {serviceTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <Input
            id="service-date"
            name="date"
            label="Service date"
            type="date"
            value={form.date}
            onChange={updateField}
            required
          />
        </div>

        {weekday && (
          <p className="text-sm text-muted">
            Selected day: <strong className="text-ink">{weekday}</strong>
          </p>
        )}

        {form.serviceType === 'Midweek Service' && (
          <p className="text-sm text-muted">
            Midweek Services can be scheduled Monday to Friday.
          </p>
        )}

        <div className="rounded-xl bg-brand-50 p-4">
          <h3 className="mb-1 text-sm font-semibold text-brand-900">
            Attendance window
          </h3>
          <p className="mb-4 text-xs text-brand-800">
            Protocol officers can record attendance only during this window.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="attendance-start"
              name="attendanceStartTime"
              label="Attendance opens"
              type="time"
              value={form.attendanceStartTime}
              onChange={updateField}
              required
            />
            <Input
              id="attendance-end"
              name="attendanceEndTime"
              label="Attendance closes"
              type="time"
              value={form.attendanceEndTime}
              onChange={updateField}
              required
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-danger">
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {initialValues.id ? 'Save changes' : 'Create service'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default function ServicesManagement() {
  const [services, setServices] = useState(() => getServices())
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('All')

  const editingService = services.find((item) => item.id === editingId)

  function persist(nextServices) {
    setServices(nextServices)
    saveServices(nextServices)
  }

  function openCreateForm() {
    setEditingId(null)
    setShowForm(true)
  }

  function openEditForm(service) {
    setEditingId(service.id)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingId(null)
  }

  function handleSave(values) {
    if (editingId) {
      persist(
        services.map((service) =>
          service.id === editingId
            ? { ...service, ...values }
            : service,
        ),
      )
    } else {
      const newService = {
        ...values,
        id: `SVC-${Date.now()}`,
        status: 'Scheduled',
      }

      persist([newService, ...services])
    }

    closeForm()
  }

  function updateStatus(service, status) {
    const nextServices = services.map((item) =>
      item.id === service.id ? { ...item, status } : item,
    )

    persist(nextServices)
  }

  const visibleServices = services.filter((service) => {
    const status = getServiceStatus(service)
    return filter === 'All' || status === filter
  })

  const counts = {
    All: services.length,
    Scheduled: services.filter(
      (item) => getServiceStatus(item) === 'Scheduled',
    ).length,
    Completed: services.filter(
      (item) => getServiceStatus(item) === 'Completed',
    ).length,
    Cancelled: services.filter(
      (item) => getServiceStatus(item) === 'Cancelled',
    ).length,
  }

  return (
    <div>
      <PageHeader
        title="Chapel Services"
        description="Create and manage Sunday Services, Midweek Services and special events."
        action={
          <Button onClick={openCreateForm}>
            <Plus size={17} />
            Create service
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Object.entries(counts).map(([label, value]) => (
          <button
            key={label}
            type="button"
            onClick={() => setFilter(label)}
            className={`rounded-xl border p-4 text-left transition ${
              filter === label
                ? 'border-brand-500 bg-brand-50'
                : 'border-line bg-surface hover:border-brand-300'
            }`}
          >
            <p className="text-sm text-muted">{label} services</p>
            <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
          </button>
        ))}
      </div>

      {showForm && (
        <ServiceForm
          key={editingId || 'new-service'}
          initialValues={editingService || emptyForm}
          services={services}
          editingId={editingId}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      <Card padding="p-0">
        <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">All services</h2>
            <p className="mt-1 text-xs text-muted">
              {visibleServices.length} service
              {visibleServices.length === 1 ? '' : 's'} displayed
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm text-muted">
            Filter
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink"
            >
              {['All', 'Scheduled', 'Completed', 'Cancelled'].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        {visibleServices.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <CalendarDays className="mx-auto text-muted" size={32} />
            <p className="mt-3 font-semibold text-ink">No services found</p>
            <p className="mt-1 text-sm text-muted">
              Create a service or choose another filter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {visibleServices.map((service) => {
              const status = getServiceStatus(service)
              const canEdit = status !== 'Completed'

              return (
                <div
                  key={service.id}
                  className="flex flex-col gap-4 p-5 xl:flex-row xl:items-center xl:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-ink">
                        {service.title}
                      </h3>
                      <StatusBadge status={status} />
                      <TypeBadge type={service.serviceType} />
                    </div>

                    <p className="mt-1 text-xs text-muted">{service.id}</p>

                    <div className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2 xl:grid-cols-3">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {formatServiceDate(service.date)}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={15} />
                        {service.venue}
                      </p>
                    </div>

                    <p className="mt-2 text-xs text-muted">
                      Attendance window:{' '}
                      <span className="font-semibold text-ink">
                        {formatServiceTime(service.attendanceStartTime)}
                        {' – '}
                        {formatServiceTime(service.attendanceEndTime)}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {canEdit && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditForm(service)}
                      >
                        <Pencil size={14} />
                        Edit
                      </Button>
                    )}

                    {status === 'Scheduled' && (
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => updateStatus(service, 'Cancelled')}
                      >
                        <Ban size={14} />
                        Cancel
                      </Button>
                    )}

                    {status === 'Cancelled' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(service, 'Scheduled')}
                      >
                        <RotateCcw size={14} />
                        Restore
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>

      <p className="mt-4 text-xs text-muted">
        Demo mode: changes are saved in this browser only. Backend integration
        is required for shared schedules, access enforcement and permanent records.
      </p>
    </div>
  )
}
