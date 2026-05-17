"use client"
import React from 'react'
import useStore from '../../store/useStore'
import { motion } from 'framer-motion'
import { Sliders } from 'lucide-react'

export default function FilterPanel() {
  const filters = useStore(s => s.filters)
  const setFilters = useStore(s => s.setFilters)

  const toggle = (key: keyof typeof filters, value: string) => {
    const list = (filters as any)[key] as string[]
    const next = list.includes(value) ? list.filter((x: string)=>x!==value) : [...list, value]
    setFilters({ [key]: next } as any)
  }

  return (
    <motion.aside 
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 rounded-lg w-full border-tech"
    >
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[rgba(6,182,212,0.2)]">
        <Sliders className="w-4 h-4 text-[#06b6d4]" />
        <div className="text-sm font-semibold text-neon-cyan font-mono">FILTERS</div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Battery */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Battery Range</div>
          <div className="flex gap-2">
            <input 
              type="number" 
              className="w-1/2 rounded bg-slate-900/80 border border-[rgba(6,182,212,0.15)] text-slate-100 px-3 py-2 text-xs font-mono outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4]/30 transition-all duration-300 placeholder-slate-600" 
              value={filters.batteryMin} 
              onChange={(e)=>setFilters({ batteryMin: Number(e.target.value) })}
              min="0"
              max="100"
              placeholder="Min"
            />
            <input 
              type="number" 
              className="w-1/2 rounded bg-slate-900/80 border border-[rgba(6,182,212,0.15)] text-slate-100 px-3 py-2 text-xs font-mono outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4]/30 transition-all duration-300 placeholder-slate-600" 
              value={filters.batteryMax} 
              onChange={(e)=>setFilters({ batteryMax: Number(e.target.value) })}
              min="0"
              max="100"
              placeholder="Max"
            />
          </div>
          <div className="text-xs text-slate-500 font-mono text-center">{filters.batteryMin}% - {filters.batteryMax}%</div>
        </div>

        {/* Statuses */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Status</div>
          <div className="flex gap-2 flex-wrap">
            {['Active','Charging','Idle','Maintenance','Offline'].map(s => (
              <motion.button 
                key={s} 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={()=>toggle('statuses', s)} 
                className={`px-2.5 py-1.5 rounded text-xs font-mono transition-all ${
                  filters.statuses.includes(s) 
                    ? 'bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9] text-black glow-cyan' 
                    : 'bg-[rgba(6,182,212,0.05)] border border-[rgba(6,182,212,0.2)] hover:border-[#06b6d4]'
                }`}
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Manufacturers */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Manufacturer</div>
          <div className="flex gap-2 flex-wrap">
            {['Tesla','Rivian','BYD','Hyundai','Kia','Lucid','Tata','Mahindra'].map(m => (
              <motion.button 
                key={m} 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={()=>toggle('manufacturers', m)} 
                className={`px-2.5 py-1.5 rounded text-xs font-mono transition-all ${
                  filters.manufacturers.includes(m) 
                    ? 'bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-black' 
                    : 'bg-[rgba(16,185,129,0.05)] border border-[rgba(16,185,129,0.2)] hover:border-[#10b981]'
                }`}
              >
                {m}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
