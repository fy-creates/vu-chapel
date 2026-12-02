
export default function Input({
  label,
  error,
  helperText,
  id,
  className = '',
  ...props
}) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-ink"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        className={`
          w-full rounded-lg border bg-white px-3.5 py-2.5
          text-sm text-ink placeholder:text-muted
          outline-none transition
          focus:border-brand-500 focus:ring-2 focus:ring-brand-100
          disabled:cursor-not-allowed disabled:bg-page
          ${error ? 'border-danger' : 'border-line'}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="text-xs text-danger">{error}</p>
      )}

      {!error && helperText && (
        <p className="text-xs text-muted">{helperText}</p>
      )}
    </div>
  )
}
