import theme from '../../config/theme'

// Renders children on a fixed 16:9 canvas, scaled by `scale`.
export default function ScaledSlide({ scale, children, className = '' }) {
  const { width, height } = theme.slide
  return (
    <div style={{ width: width * scale, height: height * scale }} className={`relative overflow-hidden ${className}`}>
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0">
        {children}
      </div>
    </div>
  )
}
