"use client"
import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'
import { PieChart as PieIcon } from 'lucide-react'

const STATUS_COLORS: Record<string, string> = {
  Active: '#10b981',      // Emerald Green
  Charging: '#06b6d4',    // Cyan
  Idle: '#f59e0b',        // Amber
  Maintenance: '#f97316', // Orange
  Offline: '#ef4444'      // Red
}

export default function StatusPie({ data }: { data: { name: string, value: number }[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 rounded-lg border-tech"
    >
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[rgba(6,182,212,0.2)]">
        <PieIcon className="w-4 h-4 text-[#06b6d4]" />
        <div className="text-sm font-mono font-semibold text-slate-300 uppercase tracking-wider">Fleet Status Distribution</div>
      </div>
      <div className="w-full h-48 mt-2">
        <ResponsiveContainer>
          <PieChart>
            <Pie 
              data={data} 
              dataKey="value" 
              nameKey="name" 
              innerRadius={40} 
              outerRadius={75} 
              paddingAngle={3}
              isAnimationActive={true}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#94a3b8'} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderRadius: '8px'
              }}
              labelStyle={{ color: '#06b6d4', fontFamily: 'monospace' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 space-y-2">
        {data.map((item, i) => (
          <motion.div key={i} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ background: STATUS_COLORS[item.name] || '#94a3b8' }} />
            <span className="text-slate-400 flex-1 font-mono">{item.name}</span>
            <span className="text-slate-300 font-semibold">{item.value}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
