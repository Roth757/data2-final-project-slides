import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function TableOfContents({ open, onClose, toc, index, onJump, meta }) {
  const currentSection = [...toc].reverse().find((s) => index >= s.start)
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-40 bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            className="scrollbar-thin fixed left-0 top-0 z-50 h-full w-[380px] overflow-y-auto border-r border-line bg-surface p-6 shadow-2xl"
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">Contents</div>
                <div className="mt-1 font-semibold leading-snug text-ink">{meta.shortTitle}</div>
              </div>
              <button onClick={onClose} className="rounded-lg p-1 text-muted hover:bg-line/60"><X className="h-5 w-5" /></button>
            </div>
            <button onClick={() => onJump(0)} className="mb-2 w-full rounded-lg px-3 py-2 text-left text-sm text-muted hover:bg-line/50">Title</button>
            {toc.map((s) => (
              <div key={s.number} className="mb-1">
                <button
                  onClick={() => onJump(s.start)}
                  className={`flex w-full items-baseline gap-3 rounded-lg px-3 py-2 text-left hover:bg-line/50 ${currentSection === s ? 'bg-accent/10' : ''}`}
                >
                  <span className="num text-sm font-semibold text-accent">{s.number}</span>
                  <span className="font-medium text-ink">{s.title}</span>
                </button>
                {s.subsections.map((sub) => (
                  <button key={sub.label} onClick={() => onJump(sub.start)} className="block w-full rounded-lg py-1 pl-11 pr-3 text-left text-sm text-muted hover:text-ink">
                    {sub.label}
                  </button>
                ))}
              </div>
            ))}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
