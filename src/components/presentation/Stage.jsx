import { AnimatePresence, motion } from 'framer-motion'
import theme from '../../config/theme'
import { useScale } from '../../hooks/useScale'
import ScaledSlide from './ScaledSlide'
import SlideRenderer from './SlideRenderer'

export default function Stage({ slide, meta, direction, padding }) {
  const [ref, scale] = useScale(theme.slide.width, theme.slide.height, padding)
  return (
    <div ref={ref} className="flex h-full w-full items-center justify-center">
      <ScaledSlide scale={scale} className="rounded-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-line">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={slide.key}
            custom={direction}
            initial={{ opacity: 0, x: 40 * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 * direction }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <SlideRenderer slide={slide} meta={meta} />
          </motion.div>
        </AnimatePresence>
      </ScaledSlide>
    </div>
  )
}
