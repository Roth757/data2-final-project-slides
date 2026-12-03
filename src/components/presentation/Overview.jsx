import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { X } from 'lucide-react'
import ScaledSlide from './ScaledSlide'
import SlideRenderer from './SlideRenderer'

const THUMB = 0.17

export default function Overview({ open, onClose, slides, index, onJump, meta }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="scrollbar-thin fixed inset-0 z-50 overflow-y-auto bg-canvas/95 p-8 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="mx-auto mb-6 flex max-w-[1800px] items-center justify-between">
            <div className="text-lg font-semibold text-ink">All slides <span className="text-muted">({slides.length})</span></div>
            <button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-line/60"><X className="h-5 w-5" /></button>
          </div>
          <MotionConfig transition={{ duration: 0 }}>
            <div className="mx-auto flex max-w-[1800px] flex-wrap gap-5">
              {slides.map((s, i) => (
                <button key={s.key} onClick={() => onJump(i)} className="group text-left">
                  <ScaledSlide scale={THUMB} className={`pointer-events-none rounded-lg ring-2 ${i === index ? 'ring-accent' : 'ring-line group-hover:ring-muted'}`}>
                    <SlideRenderer slide={s} meta={meta} />
                  </ScaledSlide>
                  <div className="mt-1.5 truncate text-xs text-muted" style={{ width: 1600 * THUMB }}>
                    <span className="num font-semibold text-ink">{i + 1}</span> · {s.title || s.sectionTitle || s.statement || 'Title'}
                  </div>
                </button>
              ))}
            </div>
          </MotionConfig>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
