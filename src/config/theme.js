// Theme settings. Colours are hex; they are applied as CSS variables
// (for Tailwind classes) and passed directly to charts.
// Change these to re-brand the whole deck.

const theme = {
  defaultMode: 'light', // 'light' | 'dark'
  fontFamily: '"Inter Variable", Inter, system-ui, sans-serif',
  modes: {
    light: {
      canvas: '#eef0f4', // page behind the slide
      surface: '#ffffff', // slide background
      ink: '#0f172a', // main text
      muted: '#64748b', // secondary text
      line: '#e2e8f0', // borders, grid lines
      accent: '#b8860b', // primary accent (gold)
      accent2: '#1e3a8a', // secondary accent (navy)
      up: '#15803d',
      down: '#b91c1c',
    },
    dark: {
      canvas: '#05070b',
      surface: '#0f1520',
      ink: '#f1f5f9',
      muted: '#94a3b8',
      line: '#253042',
      accent: '#e2b340',
      accent2: '#7aa2ff',
      up: '#4ade80',
      down: '#f87171',
    },
  },
  // Ordered palette for multi-series charts (per mode).
  series: {
    light: ['#b8860b', '#1e3a8a', '#0f766e', '#9f1239', '#6d28d9', '#c2410c', '#475569'],
    dark: ['#e2b340', '#7aa2ff', '#2dd4bf', '#fb7185', '#a78bfa', '#fb923c', '#94a3b8'],
  },
  // Slide canvas (16:9). Content is laid out at this size and scaled to fit.
  slide: { width: 1600, height: 900 },
}

export default theme
