export default function Card({
  children,
  className = '',
  padding = 'p-5',
  ...props
}) {
  return (
    <div
      className={`
        rounded-2xl border border-line bg-surface
        shadow-card
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
