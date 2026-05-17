"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { Map } from 'lucide-react'

export default function RegionHeatmap({ data }: { data: { region: string, value: number }[] }) {
  const max = Math.max(...data.map(d => d.value), 1)
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 rounded-lg border-tech"
    >
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[rgba(6,182,212,0.2)]">
        <Map className="w-4 h-4 text-[#06b6d4]" />
        <div className="text-sm font-mono font-semibold text-slate-300 uppercase tracking-wider">Regional Distribution</div>
      </div>
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3"
      >
        {data.map(d => {
          const pct = Math.round((d.value / max) * 100)
          const intensity = pct / 100
          return (
            <motion.div 
              key={d.region} 
              variants={item}
              whileHover={{ scale: 1.02 }}
              className="p-3 rounded-lg border-tech bg-[rgba(6,182,212,0.05)] hover:bg-[rgba(6,182,212,0.1)] transition-all"
              style={{
                background: `linear-gradient(135deg, rgba(6, 182, 212, ${0.05 + intensity * 0.15}) 0%, rgba(14, 165, 233, ${0.03 + intensity * 0.1}) 100%)`
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-mono font-semibold text-neon-cyan">{d.region}</div>
                  <div className="text-xs text-slate-400 font-mono mt-1">{d.value} vehicles</div>
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
                  className="w-12 h-12 rounded-lg flex items-center justify-center font-mono font-bold text-sm glow-cyan"
                  style={{
                    background: `linear-gradient(135deg, rgba(6, 182, 212, ${0.3 + intensity * 0.5}) 0%, rgba(14, 165, 233, ${0.2 + intensity * 0.4}) 100%)`
                  }}
                >
                  {pct}%
                </motion.div>
              </div>
              <div className="mt-2 h-1 rounded-full bg-[rgba(6,182,212,0.1)] overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9]"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
