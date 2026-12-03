import { useCallback, useEffect, useState } from 'react'

const readHash = (total) => {
  const m = window.location.hash.match(/slide-(\d+)/)
  const n = m ? parseInt(m[1], 10) - 1 : 0
  return Math.min(Math.max(n, 0), Math.max(total - 1, 0))
}

// Slide index state + keyboard navigation + URL hash sync (#slide-3).
export function useDeck(total, { onEscape, shortcuts = {} } = {}) {
  const [index, setIndex] = useState(() => readHash(total))
  const [direction, setDirection] = useState(1)

  const goTo = useCallback(
    (i) => {
      const next = Math.min(Math.max(i, 0), total - 1)
      setIndex((cur) => {
        setDirection(next >= cur ? 1 : -1)
        return next
      })
    },
    [total],
  )
  const next = useCallback(() => setIndex((i) => (setDirection(1), Math.min(i + 1, total - 1))), [total])
  const prev = useCallback(() => setIndex((i) => (setDirection(-1), Math.max(i - 1, 0))), [])

  useEffect(() => {
    const target = `#slide-${index + 1}`
    if (window.location.hash !== target) history.replaceState(null, '', target)
  }, [index])

  useEffect(() => {
    const onHash = () => goTo(readHash(total))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [goTo, total])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, [contenteditable]')) return
      const k = e.key
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) {
        e.preventDefault()
        if (k === ' ' && e.shiftKey) prev()
        else next()
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) {
        e.preventDefault()
        prev()
      } else if (k === 'Home') goTo(0)
      else if (k === 'End') goTo(total - 1)
      else if (k === 'Escape') onEscape?.()
      else if (shortcuts[k.toLowerCase()]) shortcuts[k.toLowerCase()]()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo, total, onEscape, shortcuts])

  return { index, direction, next, prev, goTo }
}
