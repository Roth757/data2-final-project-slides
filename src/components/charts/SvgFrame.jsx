// Fixed-coordinate SVG that scales to its container.
export default function SvgFrame({ width = 800, height = 450, children, className = '' }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`h-full w-full ${className}`} preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  )
}
