"use client"
import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

export default function BatteryTrend({ data }: { data: { time: string, avg: number }[] }) {
  const trend = data.length > 1 ? data[data.length - 1].avg - data[0].avg : 0
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 rounded-lg border-tech"
    >
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-[rgba(6,182,212,0.2)]">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#06b6d4]" />
          <div className="text-sm font-mono font-semibold text-slate-300 uppercase tracking-wider">Battery Health Trend</div>
        </div>
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`text-xs font-mono font-semibold ${trend > 0 ? 'text-[#10b981]' : 'text-orange-400'}`}
        >
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend).toFixed(1)}%
        </motion.div>
      </div>
      <div className="w-full h-44 mt-2">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '11px' }} />
            <YAxis domain={[50, 100]} stroke="#64748b" style={{ fontSize: '11px' }} />
            <Tooltip 
              contentStyle={{
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderRadius: '8px'
              }}
              labelStyle={{ color: '#06b6d4', fontFamily: 'monospace' }}
            />
            <Line 
              dataKey="avg" 
              stroke="#06b6d4" 
              strokeWidth={2.5} 
              dot={false}
              isAnimationActive={true}
              animationDuration={800}
              filter="drop-shadow(0 0 8px rgba(6, 182, 212, 0.5))"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
