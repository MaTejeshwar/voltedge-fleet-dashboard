"use client"
import React, { useEffect, useMemo, useState } from 'react'
import useStore from '../../store/useStore'
import StatCard from './StatCard'
import FilterPanel from '../filters/FilterPanel'
import VehicleCard from '../vehicles/VehicleCard'
import VehicleModal from '../vehicles/VehicleModal'
import StatusPie from '../charts/StatusPie'
import BatteryTrend from '../charts/BatteryTrend'
import ChargingPattern from '../charts/ChargingPattern'
import RegionHeatmap from '../charts/RegionHeatmap'
import CommandPalette from '../ui/CommandPalette'
import MobileNav from '../ui/MobileNav'
import Onboarding from './Onboarding'
import useKeyboardShortcuts from '../../hooks/useKeyboardShortcuts'
import { exportCSV } from '../../lib/utils'
import { motion } from 'framer-motion'
import { Zap, Activity, AlertCircle } from 'lucide-react'

export default function Dashboard() {
  const vehicles = useStore(s => s.vehicles)
  const setVehicles = useStore(s => s.setVehicles)
  const filters = useStore(s => s.filters)
  const setSelected = useStore(s => s.setSelected)
  const selected = useStore(s => s.selectedVehicle)
  const [loading, setLoading] = useState(true)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useKeyboardShortcuts({
    openCommand: ()=>setPaletteOpen(true),
    focusSearch: ()=>{ const el = document.querySelector('input[placeholder^="Search"]') as HTMLInputElement | null; el?.focus() }
  })

  async function fetchVehicles(silent = false) {
    if (!silent) setLoading(true)
    try {
      const res = await fetch('/api/vehicles')
      const json = await res.json()
      setVehicles(json.vehicles)
    } catch (e) {
      console.error(e)
    } finally {
      if (!silent) setLoading(false)
    }
  }

  useEffect(() => {
    fetchVehicles(false)
    const id = setInterval(() => fetchVehicles(true), 8000)
    return () => clearInterval(id)
  }, [])

  const filtered = useMemo(()=>{
    let list = vehicles.slice()
    if (filters.q) list = list.filter(v => (v.id + ' ' + v.model + ' ' + v.region + ' ' + v.vehicleStatus + ' ' + v.manufacturer).toLowerCase().includes(filters.q.toLowerCase()))
    list = list.filter(v => v.batteryLevel >= filters.batteryMin && v.batteryLevel <= filters.batteryMax)
    if (filters.statuses.length) list = list.filter(v => filters.statuses.includes(v.vehicleStatus))
    if (filters.manufacturers.length) list = list.filter(v => filters.manufacturers.includes(v.manufacturer))
    if (filters.regions.length) list = list.filter(v => filters.regions.includes(v.region))
    return list
  }, [vehicles, filters])

  const stats = useMemo(()=>{
    const total = vehicles.length
    const active = vehicles.filter(v=>v.vehicleStatus === 'Active').length
    const charging = vehicles.filter(v=>v.chargingStatus === 'Charging').length
    const critical = vehicles.filter(v=>v.alerts && v.alerts.length>0).length
    const avgHealth = total ? Math.round(vehicles.reduce((s,v)=>s+v.batteryHealth,0)/total) : 0
    const efficiency = total ? Math.round(vehicles.reduce((s,v)=>s+v.efficiencyScore,0)/total) : 0
    return { total, active, charging, critical, avgHealth, efficiency }
  }, [vehicles])

  const statusData = useMemo(()=>{
    const map = new Map<string, number>()
    vehicles.forEach(v => map.set(v.vehicleStatus, (map.get(v.vehicleStatus)||0)+1))
    return Array.from(map.entries()).map(([name,value])=>({ name, value }))
  },[vehicles])

  const batteryTrend = Array.from({length:8}).map((_,i)=>({ time: `-${7-i}d`, avg: Math.round(80 + Math.sin(i/2)*5 ) }))
  const chargingPattern = [{name:'00-06', value: 12},{name:'06-12', value:40},{name:'12-18', value:80},{name:'18-24', value:36}]

  return (
    <div className="space-y-6">
      <CommandPalette open={paletteOpen} onClose={()=>setPaletteOpen(false)} />

      {/* Stats Row */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-4 gap-4"
      >
        <StatCard title="Total Vehicles" value={stats.total} icon={<Zap className="w-4 h-4" />} />
        <StatCard title="Active Vehicles" value={stats.active} icon={<Activity className="w-4 h-4" />} />
        <StatCard title="Charging Now" value={stats.charging} icon={<Zap className="w-4 h-4" />} />
        <StatCard title="Critical Alerts" value={stats.critical} icon={<AlertCircle className="w-4 h-4" />} />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <FilterPanel />

          {(!loading && vehicles.length === 0) ? (
            <Onboarding />
          ) : (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.05 }}
                className="grid grid-cols-3 gap-4"
              >
                {loading ? Array.from({length:6}).map((_,i)=>(
                  <motion.div 
                    key={i} 
                    className="card p-4 h-32 rounded-lg border-tech animate-pulse"
                    style={{
                      background: 'linear-gradient(135deg, rgba(6,182,212,0.05), rgba(14,165,233,0.02))'
                    }}
                  />
                )) : (
                  filtered.slice(0,9).map(v => (
                    <motion.div 
                      key={v.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <VehicleCard v={v} onOpen={(veh)=>setSelected(veh)} />
                    </motion.div>
                  ))
                )}
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-between mt-4 p-4 rounded-lg border border-[rgba(6,182,212,0.15)] bg-[rgba(6,182,212,0.03)]"
              >
                <div className="text-sm text-slate-300 font-mono">
                  Showing <span className="text-[#06b6d4] font-semibold">{filtered.length}</span> of <span className="text-[#06b6d4] font-semibold">{vehicles.length}</span> vehicles
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9] text-black text-sm font-mono font-semibold glow-cyan transition-all hover:shadow-lg" 
                  onClick={()=>{
                    const url = exportCSV(filtered)
                    if (url) { const a = document.createElement('a'); a.href = url; a.download = 'voltedge_export.csv'; a.click(); URL.revokeObjectURL(url) }
                  }}
                >
                  Export CSV
                </motion.button>
              </motion.div>
            </>
          )}
        </div>

        {/* Right Sidebar Charts */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <StatusPie data={statusData} />
          <BatteryTrend data={batteryTrend} />
          <ChargingPattern data={chargingPattern} />
        </motion.div>
      </div>

      {/* Regional Heatmap */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <RegionHeatmap data={vehicles.reduce((acc: any, v) => {
          const existing = acc.find((r: any) => r.region === v.region)
          if (existing) existing.value++
          else acc.push({ region: v.region, value: 1 })
          return acc
        }, [])} />
      </motion.div>

      <VehicleModal open={!!selected} onClose={()=>setSelected(null)} vehicle={selected} />

      <MobileNav />
    </div>
  )
}
