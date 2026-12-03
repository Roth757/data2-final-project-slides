import {
  AlertTriangle, BarChart3, CalendarClock, Circle, Database, Download, Layers, Scale, ShieldCheck, Sparkles, Table2, TrendingDown, TrendingUp,
} from 'lucide-react'

// Register icons by name here (importing all of lucide bloats the bundle).
const ICONS = { AlertTriangle, BarChart3, CalendarClock, Circle, Database, Download, Layers, Scale, ShieldCheck, Sparkles, Table2, TrendingDown, TrendingUp }

export default function Icon({ name, className = 'h-6 w-6' }) {
  const C = ICONS[name] || Circle
  return <C className={className} />
}
