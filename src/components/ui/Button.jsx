
const variants = {
  primary: 'bg-brand-700 text-white shadow-sm shadow-brand-900/20 hover:bg-brand-800',
  secondary: 'bg-brand-100 text-brand-900 hover:bg-brand-200',
  outline: 'border border-line bg-white text-ink hover:border-brand-300 hover:bg-brand-50',
  danger: 'bg-danger text-white hover:opacity-90',
  ghost: 'bg-transparent text-ink hover:bg-brand-50',
}

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl font-semibold
        transition-[background-color,border-color,box-shadow,transform] duration-200 active:translate-y-px motion-reduce:transition-none
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-brand-500
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
