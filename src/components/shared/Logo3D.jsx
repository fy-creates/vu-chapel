import lettersImage from '../../assets/logo-letters.webp'
import hatImage from '../../assets/logo-hat.webp'

const DEPTH_SLICES = 8

/**
 * The VU Chapel logo in 3D. Decorative motion only: the label is carried by
 * the surrounding text or by the aria-label below.
 */
export default function Logo3D({ size = 48, label = 'VU Chapel logo', className = '' }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`logo3d ${className}`}
      style={{ '--logo-size': `${size}px` }}
    >
      <div className="logo3d-stage" aria-hidden="true">
        {/* Thickness: copies of the letters stacked backwards, each slightly darker */}
        {Array.from({ length: DEPTH_SLICES }, (_, index) => DEPTH_SLICES - index).map((depth) => (
          <img
            key={depth}
            src={lettersImage}
            alt=""
            width={size}
            height={size}
            decoding="async"
            className="logo3d-layer logo3d-slice"
            style={{ '--i': depth }}
          />
        ))}

        <img
          src={lettersImage}
          alt=""
          width={size}
          height={size}
          decoding="async"
          className="logo3d-layer"
        />
        <img
          src={hatImage}
          alt=""
          width={size}
          height={size}
          decoding="async"
          className="logo3d-layer logo3d-hat"
        />
      </div>
    </div>
  )
}
