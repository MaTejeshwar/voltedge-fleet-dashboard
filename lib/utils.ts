import { Vehicle } from '../types/vehicle'

export function batteryColor(p: number) {
  if (p > 75) return 'text-emerald-400'
  if (p > 45) return 'text-cyan-300'
  if (p > 20) return 'text-orange-400'
  return 'text-red-400'
}

export function exportCSV(vehicles: Vehicle[]) {
  if (!vehicles || vehicles.length === 0) return null
  const keys = Object.keys(vehicles[0])
  const rows = vehicles.map(v => keys.map(k => JSON.stringify((v as any)[k] ?? '')).join(','))
  const csv = [keys.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  return url
}
