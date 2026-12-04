import campusImage from '../../assets/campus-entrance.webp'

/**
 * The campus gate, framed as an arch. A second outline sits slightly behind
 * and offset, so the arch reads as a layered window rather than a masked photo.
 * Purely presentational: size and position come from the parent via className.
 */
export default function CampusArch({ className = '' }) {
  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-3 -translate-y-3 rounded-t-full border border-accent/70 sm:-translate-x-4 sm:-translate-y-4"
      />

      <div className="absolute inset-0 animate-gate-open overflow-hidden rounded-t-full bg-brand-900 motion-reduce:animate-none">
        <img
          src={campusImage}
          alt="The main gate of Vision University in afternoon light"
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full animate-settle object-cover object-[50%_42%] motion-reduce:animate-none"
        />
      </div>
    </div>
  )
}
