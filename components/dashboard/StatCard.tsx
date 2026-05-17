"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

export default function StatCard({ title, value, subtitle, icon }: { title: string, value: React.ReactNode, subtitle?: string, icon?: React.ReactNode }) {
  return (
    <motion.div 
      initial={{opacity:0, y:12}}
      animate={{opacity:1, y:0}}
      whileHover={{ y: -4 }}
      className="card p-6 rounded-lg w-full relative overflow-hidden group border-tech"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(6,182,212,0.1)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">{title}</div>
          {icon && <div className="text-[#06b6d4] opacity-60">{icon}</div>}
        </div>
        <div className="mt-2">
          <motion.div 
            className="text-3xl font-bold text-neon-cyan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {value}
          </motion.div>
        </div>
        {subtitle && <div className="text-xs text-slate-500 font-mono">{subtitle}</div>}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}
