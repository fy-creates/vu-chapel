import Card from '../ui/Card'

const WIDTH = 640
const HEIGHT = 280
const PAD = { top: 24, right: 16, bottom: 40, left: 36 }

function shortDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  })
}

function niceMax(value) {
  if (value <= 4) return 4
  const step = value <= 10 ? 2 : value <= 50 ? 10 : 50
  return Math.ceil(value / step) * step
}

/** Present and absent counts for each service, oldest to newest. */
export function ServiceTrendChart({ services }) {
  const ordered = [...services].sort((a, b) => a.date.localeCompare(b.date))
  const top = niceMax(Math.max(1, ...ordered.map((s) => s.present + s.absent)))

  const innerW = WIDTH - PAD.left - PAD.right
  const innerH = HEIGHT - PAD.top - PAD.bottom
  const slot = innerW / Math.max(ordered.length, 1)
  const barW = Math.min(44, slot * 0.58)
  const yFor = (count) => PAD.top + innerH * (1 - count / top)
  const labelEvery = ordered.length > 8 ? 2 : 1
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(top * t))

  const summary = ordered.length
    ? `Present and absent students for ${ordered.length} services, ${shortDate(ordered[0].date)} to ${shortDate(ordered[ordered.length - 1].date)}.`
    : 'No data'

  return (
    <Card padding="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
            Present and absent per service
          </h2>
          <p className="mt-1 text-xs text-muted">Student counts, oldest service to newest.</p>
        </div>

        <ul className="flex items-center gap-4 text-xs text-ink">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-brand-700" />
            Present
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-danger" />
            Absent
          </li>
        </ul>
      </div>

      {ordered.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-brand-200 bg-brand-50/50 p-8 text-center text-sm text-muted">
          No records match the selected filters.
        </p>
      ) : (
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={summary}
          className="mt-4 h-auto w-full"
        >
          {ticks.map((tick) => (
            <g key={tick}>
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={yFor(tick)}
                y2={yFor(tick)}
                stroke="var(--border)"
                strokeDasharray={tick === 0 ? undefined : '3 5'}
              />
              <text x={PAD.left - 8} y={yFor(tick) + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">
                {tick}
              </text>
            </g>
          ))}

          {ordered.map((service, index) => {
            const cx = PAD.left + slot * index + slot / 2
            const x = cx - barW / 2
            const presentTop = yFor(service.present)
            const absentTop = yFor(service.present + service.absent)
            const label = `${service.title}, ${shortDate(service.date)}: ${service.present} present, ${service.absent} absent`

            return (
              <g key={service.id}>
                <g
                  className="animate-bar-grow motion-reduce:animate-none"
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'bottom',
                    animationDelay: `${0.15 + index * 0.06}s`,
                  }}
                >
                  {service.present > 0 && (
                    <rect
                      x={x}
                      y={presentTop}
                      width={barW}
                      height={yFor(0) - presentTop}
                      rx="6"
                      fill="var(--brand-700)"
                    >
                      <title>{label}</title>
                    </rect>
                  )}
                  {service.absent > 0 && (
                    <rect
                      x={x}
                      y={absentTop}
                      width={barW}
                      height={presentTop - absentTop - (service.present > 0 ? 2 : 0)}
                      rx="6"
                      fill="var(--danger)"
                    >
                      <title>{label}</title>
                    </rect>
                  )}
                </g>

                {index % labelEvery === 0 && (
                  <text x={cx} y={HEIGHT - 14} textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                    {shortDate(service.date)}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      )}
    </Card>
  )
}

const DONUT_RADIUS = 52

/** Present against absent, with the rate in the middle. */
export function AttendanceDonut({ present, absent }) {
  const total = present + absent
  const rate = total ? Math.round((present / total) * 100) : 0

  const baseStroke =
    total === 0 ? 'stroke-brand-100' : absent > 0 ? 'stroke-danger' : 'stroke-brand-700'

  return (
    <Card padding="p-5 sm:p-6" className="flex flex-col">
      <h2 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">
        Present and absent
      </h2>
      <p className="mt-1 text-xs text-muted">Across the records in this report.</p>

      <div className="mt-5 flex flex-1 flex-col items-center justify-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
        <div
          role="img"
          aria-label={`${rate} percent present. ${present} present, ${absent} absent.`}
          className="relative h-40 w-40 shrink-0"
        >
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="70" cy="70" r={DONUT_RADIUS} fill="none" strokeWidth="16" className={baseStroke} />
            {total > 0 && present > 0 && absent > 0 && (
              <circle
                cx="70"
                cy="70"
                r={DONUT_RADIUS}
                fill="none"
                strokeWidth="16"
                pathLength="100"
                className="animate-ring-fill stroke-brand-700 motion-reduce:animate-none"
                style={{
                  strokeDasharray: `${rate} 100`,
                  strokeDashoffset: 0,
                  '--ring-circumference': 100,
                }}
              />
            )}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
            <span className="font-display text-4xl font-medium leading-none tracking-[-0.02em] tabular-nums text-ink">
              {rate}
              <span className="text-xl text-muted">%</span>
            </span>
            <span className="mt-1 text-xs text-muted">present</span>
          </div>
        </div>

        <ul className="w-full max-w-[12rem] space-y-3 text-sm">
          <li className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden="true" className="h-3 w-3 rounded-full bg-brand-700" />
              Present
            </span>
            <span className="font-semibold tabular-nums text-ink">{present}</span>
          </li>
          <li className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden="true" className="h-3 w-3 rounded-full bg-danger" />
              Absent
            </span>
            <span className="font-semibold tabular-nums text-ink">{absent}</span>
          </li>
        </ul>
      </div>
    </Card>
  )
}
