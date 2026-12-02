
export default function Card({
  children,
  className = '',
  padding = 'p-5',
  ...props
}) {
  return (
    <div
      className={`
        rounded-xl border border-line bg-surface
        shadow-sm
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
