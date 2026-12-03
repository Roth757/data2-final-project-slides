import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import theme from '../config/theme'

const ThemeContext = createContext(null)

const hexToRgb = (hex) => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

const readStoredMode = () => {
  try {
    return localStorage.getItem('deck-theme')
  } catch {
    return null
  }
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => readStoredMode() || theme.defaultMode)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', mode === 'dark')
    Object.entries(theme.modes[mode]).forEach(([k, v]) => root.style.setProperty(`--${k}`, hexToRgb(v)))
    root.style.setProperty('font-family', theme.fontFamily)
    try {
      localStorage.setItem('deck-theme', mode)
    } catch {
      /* storage unavailable */
    }
  }, [mode])

  const value = useMemo(
    () => ({
      mode,
      colors: theme.modes[mode],
      series: theme.series[mode],
      toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
