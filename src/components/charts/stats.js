export const quantile = (sorted, q) => {
  const pos = (sorted.length - 1) * q
  const lo = Math.floor(pos)
  const hi = Math.ceil(pos)
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo)
}
export const fiveNumber = (values) => {
  const s = [...values].sort((a, b) => a - b)
  return { min: s[0], q1: quantile(s, 0.25), median: quantile(s, 0.5), q3: quantile(s, 0.75), max: s[s.length - 1] }
}
export const kde = (values, points = 60) => {
  const n = values.length
  const mean = values.reduce((a, b) => a + b, 0) / n
  const sd = Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)) || 1
  const bw = 1.06 * sd * n ** -0.2
  const min = Math.min(...values) - bw * 2
  const max = Math.max(...values) + bw * 2
  return Array.from({ length: points }, (_, i) => {
    const x = min + ((max - min) * i) / (points - 1)
    const y = values.reduce((a, v) => a + Math.exp(-0.5 * ((x - v) / bw) ** 2), 0) / (n * bw * Math.sqrt(2 * Math.PI))
    return [x, y]
  })
}
export const scaleLinear = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0)
export const niceTicks = (min, max, count = 5) => {
  const step0 = (max - min) / count
  const mag = 10 ** Math.floor(Math.log10(step0))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0)
  const start = Math.ceil(min / step) * step
  const ticks = []
  for (let t = start; t <= max + 1e-9; t += step) ticks.push(+t.toFixed(10))
  return ticks
}
