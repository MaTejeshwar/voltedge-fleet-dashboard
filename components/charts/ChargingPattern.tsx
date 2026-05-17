"use client"
import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

export default function ChargingPattern({ data }: { data: { name: string, value: number }[] }) {
  const maxValue = Math.max(...data.map(d => d.value))
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 rounded-lg border-tech"
    >
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[rgba(16,185,129,0.2)]">
        <Zap className="w-4 h-4 text-[#10b981]" />
        <div className="text-sm font-mono font-semibold text-slate-300 uppercase tracking-wider">Charging Patterns</div>
      </div>
      <div className="w-full h-44 mt-2">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16, 185, 129, 0.1)" />
            <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '11px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '11px' }} />
            <Tooltip 
              contentStyle={{
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '8px'
              }}
              labelStyle={{ color: '#10b981', fontFamily: 'monospace' }}
            />
            <Bar 
              dataKey="value" 
              fill="#10b981" 
              radius={[6, 6, 0, 0]}
              isAnimationActive={true}
              animationDuration={800}
              filter="drop-shadow(0 0 8px rgba(16, 185, 129, 0.3))"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
