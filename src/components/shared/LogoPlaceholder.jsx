import { Image } from 'lucide-react'

export default function LogoPlaceholder({
  showText = true,
  className = '',
  compact = false,
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Replace this block with the official logo when available */}
      <div
        className={`
          flex shrink-0 items-center justify-center
          rounded-xl border border-brand-200 bg-brand-50
          text-brand-600
          ${compact ? 'h-9 w-9' : 'h-11 w-11'}
        `}
        aria-label="University logo placeholder"
      >
        <Image size={compact ? 19 : 22} strokeWidth={1.7} />
      </div>

      {showText && (
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-ink">
            Vision University
          </p>
          <p className="truncate text-xs text-muted">
            Chapel Attendance
          </p>
        </div>
      )}
    </div>
  )
}

