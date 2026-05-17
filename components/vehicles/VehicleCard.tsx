"use client"
import React from 'react'
import { Vehicle } from '../../types/vehicle'
import { batteryColor } from '../../lib/utils'
import { motion } from 'framer-motion'
import { Zap, AlertCircle } from 'lucide-react'

export default function VehicleCard({ v, onOpen }: { v: Vehicle, onOpen: (v: Vehicle)=>void }) {
  const hasAlert = v.alerts.length > 0
  
  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={()=>onOpen(v)}
      className="card p-5 rounded-xl cursor-pointer relative group overflow-hidden border-tech"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(6,182,212,0.1)] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
      
      <div className="relative z-10">
        <div className="flex items-start gap-4">
          <motion.div 
            whileHover={{ rotate: -5 }}
            className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#0ea5e9] flex items-center justify-center text-black font-bold text-sm glow-cyan flex-shrink-0"
          >
            {v.manufacturer[0]}
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-2 mb-1">
              <div>
                <div className="text-sm font-semibold text-neon-cyan truncate">{v.model}</div>
                <div className="text-xs text-slate-500 font-mono">{v.id}</div>
              </div>
              {hasAlert && (
                <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                  <AlertCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                </motion.div>
              )}
            </div>
            
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <div className={`text-xs font-mono px-2 py-1 rounded ${batteryColor(v.batteryLevel)} bg-[rgba(6,182,212,0.1)]`}>
                {v.batteryLevel}% ⚡
              </div>
              <div className="text-xs text-slate-400 font-mono">{v.chargingStatus}</div>
              <div className="text-xs text-slate-500 font-mono">{v.mileage.toLocaleString()} km</div>
            </div>

            <div className="mt-2 h-1 bg-gradient-to-r from-[rgba(6,182,212,0.2)] to-transparent rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9]"
                style={{ width: `${v.batteryLevel}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-[#06b6d4] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
    </motion.div>
  )
}
