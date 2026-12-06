const TONES = {
  brand: 'bg-brand-100 text-brand-700',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  neutral: 'bg-gray-100 text-gray-600',
}

/**
 * One headline number. The value is set in the display serif so the figure,
 * not the icon, is what the eye lands on.
 */
export default function StatCard({
  label,
  value,
  description,
  icon: Icon,
  tone = 'brand',
  trend,
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-ink">{label}</p>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${TONES[tone] || TONES.brand}`}
        >
          <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
        </span>
      </div>

      <p className="mt-4 font-display text-4xl font-medium leading-none tracking-[-0.02em] tabular-nums text-ink">
        {value}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
        {trend && (
          <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">
            {trend}
          </span>
        )}
        <p className="text-xs leading-5 text-muted">{description}</p>
      </div>
    </div>
  )
}
