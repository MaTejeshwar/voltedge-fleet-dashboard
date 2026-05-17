"use client"
import React from 'react'
import Modal from '../ui/Modal'
import { Vehicle } from '../../types/vehicle'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar } from 'recharts'
import { motion } from 'framer-motion'
import { AlertTriangle, Zap, Gauge, Thermometer } from 'lucide-react'
import { batteryColor } from '../../lib/utils'

export default function VehicleModal({ open, onClose, vehicle }: { open: boolean, onClose: ()=>void, vehicle: Vehicle | null }) {
  if (!vehicle) return null
  const history = Array.from({length:12}).map((_,i)=>({ time: `${i}h`, battery: Math.max(5, vehicle.batteryLevel - i) }))
  const charging = Array.from({length:6}).map((_,i)=>({ name: `d-${i}`, kWh: Math.round( Math.random()*30 ) }))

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
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={item} className="pb-4 border-b border-[rgba(6,182,212,0.2)]">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#0ea5e9] flex items-center justify-center text-black font-bold text-lg">
              {vehicle.manufacturer[0]}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-neon-cyan font-mono">{vehicle.model} — {vehicle.id}</h3>
              <div className="text-sm text-slate-400 mt-1 font-mono">{vehicle.manufacturer} • {vehicle.region} • Lat/Lon: {vehicle.latitude}, {vehicle.longitude}</div>
              <div className="flex gap-3 mt-3 flex-wrap">
                <div className={`text-xs font-mono px-2.5 py-1 rounded ${batteryColor(vehicle.batteryLevel)} bg-[rgba(6,182,212,0.1)]`}>
                  Battery: {vehicle.batteryLevel}%
                </div>
                <div className="text-xs font-mono px-2.5 py-1 rounded bg-[rgba(14,165,233,0.1)] text-[#0ea5e9]">
                  Status: {vehicle.vehicleStatus}
                </div>
                <div className="text-xs font-mono px-2.5 py-1 rounded bg-[rgba(16,185,129,0.1)] text-[#10b981]">
                  Health: {vehicle.batteryHealth}%
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Battery trend */}
          <motion.div variants={item} className="p-4 rounded-lg border-tech">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-[#06b6d4]" />
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Battery Trend (12h)</div>
            </div>
            <div className="w-full h-40">
              <ResponsiveContainer>
                <LineChart data={history}>
                  <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '11px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '11px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'rgba(6, 182, 212, 0.1)', 
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#06b6d4' }}
                  />
                  <Line type="monotone" dataKey="battery" stroke="#06b6d4" strokeWidth={2.5} dot={false} isAnimationActive={true} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Charging history */}
          <motion.div variants={item} className="p-4 rounded-lg border-tech">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-[#10b981]" />
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Charging History</div>
            </div>
            <div className="w-full h-40">
              <ResponsiveContainer>
                <BarChart data={charging}>
                  <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '11px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '11px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'rgba(16, 185, 129, 0.1)', 
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#10b981' }}
                  />
                  <Bar dataKey="kWh" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Vehicle metrics */}
        <motion.div variants={item} className="grid grid-cols-4 gap-4">
          {[
            { icon: Gauge, label: 'Efficiency', value: `${vehicle.efficiencyScore}%`, color: 'text-[#06b6d4]' },
            { icon: Thermometer, label: 'Temperature', value: `${vehicle.temperature}°C`, color: 'text-orange-400' },
            { icon: Zap, label: 'Energy', value: `${vehicle.energyConsumption}kWh`, color: 'text-[#10b981]' },
            { icon: AlertTriangle, label: 'Maintenance', value: `${(vehicle.maintenanceRisk*100).toFixed(0)}%`, color: 'text-red-400' }
          ].map((stat, i) => (
            <motion.div key={i} className="p-3 rounded-lg border-tech bg-[rgba(6,182,212,0.05)]">
              <div className="flex items-center gap-2 mb-1">
                <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                <div className="text-xs font-mono text-slate-500 uppercase">{stat.label}</div>
              </div>
              <div className={`text-lg font-semibold font-mono ${stat.color}`}>{stat.value}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Alerts section */}
        {vehicle.alerts.length > 0 ? (
          <motion.div variants={item} className="p-4 rounded-lg border border-orange-500/30 bg-[rgba(234,88,12,0.05)]">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <div className="text-sm font-semibold text-orange-300">Active Alerts</div>
            </div>
            <div className="space-y-1">
              {vehicle.alerts.map((alert, i) => (
                <div key={i} className="text-xs text-orange-200 font-mono">• {alert}</div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div variants={item} className="p-4 rounded-lg border border-emerald-500/30 bg-[rgba(16,185,129,0.05)]">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <div className="text-sm font-semibold text-emerald-300">System Status: Nominal (No Active Alerts)</div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </Modal>
  )
}
