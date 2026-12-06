
import { useMemo, useState } from 'react'
import {
  CalendarDays,
  CalendarClock,
  CheckCircle2,
  Clock3,
  MapPin,
} from 'lucide-react'

import PageHeader from '../../components/shared/PageHeader'
import {
  chapelServices,
  formatServiceDate,
} from '../../data/studentData'

function ServiceCard({ service, upcoming }) {
  return (
    <article className="rounded-2xl border border-line bg-surface shadow-card p-5 transition hover:border-[#d9d1e8]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3e8ff] text-[#6d28d9]">
          <CalendarDays size={21} />
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            upcoming
              ? 'bg-[#f3e8ff] text-[#6d28d9]'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {upcoming ? 'Upcoming' : 'Completed'}
        </span>
      </div>

      <h3 className="mt-5 text-base font-bold text-[#1f1b2d]">
        {service.title}
      </h3>

      <div className="mt-4 space-y-3 text-sm text-[#6b6578]">
        <div className="flex items-center gap-2.5">
          <CalendarDays size={16} className="shrink-0 text-[#6d28d9]" />
          <span>{formatServiceDate(service.date)}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <Clock3 size={16} className="shrink-0 text-[#6d28d9]" />
          <span>{service.time}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <MapPin size={16} className="shrink-0 text-[#6d28d9]" />
          <span>{service.venue}</span>
        </div>
      </div>

      {upcoming && (
        <div className="mt-5 flex items-center gap-2 border-t border-[#eae6f0] pt-4 text-xs font-medium text-[#5b21b6]">
          <CalendarClock size={15} />
          Scheduled chapel service
        </div>
      )}

      {!upcoming && (
        <div className="mt-5 flex items-center gap-2 border-t border-[#eae6f0] pt-4 text-xs font-medium text-gray-500">
          <CheckCircle2 size={15} />
          Service completed
        </div>
      )}
    </article>
  )
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('all')

  const upcomingServices = useMemo(
    () =>
      chapelServices
        .filter((service) => service.status === 'upcoming')
        .sort((a, b) => a.date.localeCompare(b.date)),
    [],
  )

  const completedServices = useMemo(
    () =>
      chapelServices
        .filter(
          (service) =>
            service.status === 'present' || service.status === 'absent',
        )
        .sort((a, b) => b.date.localeCompare(a.date)),
    [],
  )

  const displayedServices =
    activeTab === 'upcoming'
      ? upcomingServices
      : activeTab === 'completed'
        ? completedServices
        : [...upcomingServices, ...completedServices].sort(
            (a, b) => a.date.localeCompare(b.date),
          )

  const tabs = [
    { value: 'all', label: 'All services' },
    { value: 'upcoming', label: 'Upcoming', count: upcomingServices.length },
    { value: 'completed', label: 'Completed', count: completedServices.length },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Chapel Services"
        description="View upcoming chapel services and previously held services."
      />

      {/* Service summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface shadow-card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#f3e8ff] p-3 text-[#6d28d9]">
              <CalendarClock size={21} />
            </div>
            <div>
              <p className="text-sm text-[#6b6578]">Upcoming services</p>
              <p className="mt-1 text-2xl font-bold text-[#1f1b2d]">
                {upcomingServices.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface shadow-card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <p className="text-sm text-[#6b6578]">Completed services</p>
              <p className="mt-1 text-2xl font-bold text-[#1f1b2d]">
                {completedServices.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              aria-pressed={activeTab === tab.value}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === tab.value
                  ? 'bg-[#5b21b6] text-white'
                  : 'border border-[#eae6f0] bg-white text-[#6b6578] hover:bg-[#faf9fc]'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="ml-2 opacity-75">{tab.count}</span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Service cards */}
      <section>
        <div className="mb-4">
          <h2 className="font-bold text-[#1f1b2d]">
            {activeTab === 'upcoming'
              ? 'Upcoming services'
              : activeTab === 'completed'
                ? 'Completed services'
                : 'All chapel services'}
          </h2>
          <p className="mt-1 text-sm text-[#6b6578]">
            {displayedServices.length} services available
          </p>
        </div>

        {displayedServices.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {displayedServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                upcoming={service.status === 'upcoming'}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#d9d1e8] bg-white px-5 py-12 text-center">
            <CalendarDays size={30} className="mx-auto text-[#a39bb3]" />
            <p className="mt-3 font-semibold text-[#1f1b2d]">
              No services available
            </p>
            <p className="mt-1 text-sm text-[#6b6578]">
              There are currently no services in this category.
            </p>
          </div>
        )}
      </section>

      <p className="text-xs text-[#6b6578]">
        Service information is demonstration data and will be supplied by the
        university system when backend integration is available.
      </p>
    </div>
  )
}
