
const variants = {
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  primary: 'bg-brand-100 text-brand-800',
  neutral: 'bg-gray-100 text-gray-700',
}

export default function Badge({
  children,
  variant = 'neutral',
  className = '',
}) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full
        px-2.5 py-1 text-xs font-semibold
        ${variants[variant] || variants.neutral}
        ${className}
      `}
    >
      {children}
    </span>
  )
}

