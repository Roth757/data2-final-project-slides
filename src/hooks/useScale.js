import { useEffect, useRef, useState } from 'react'

// Returns a ref for a container and the scale factor that fits a
// width x height canvas inside it.
export function useScale(width, height, padding = 0) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const { clientWidth: w, clientHeight: h } = el
      setScale(Math.max(0.1, Math.min((w - padding) / width, (h - padding) / height)))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width, height, padding])
  return [ref, scale]
}
