"use client"
import React, { useState } from 'react'
import Input from '../ui/Input'
import useStore from '../../store/useStore'
import useDebounce from '../../hooks/useDebounce'
import Button from '../ui/Button'
import { Sun, Moon, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

import { exportCSV } from '../../lib/utils'

export default function Header() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 250)
  const setFilters = useStore(state => state.setFilters)
  const theme = useStore(state => state.theme)
  const toggleTheme = useStore(state => state.toggleTheme)
  const vehicles = useStore(state => state.vehicles)

  React.useEffect(() => {
    setFilters({ q: debounced })
  }, [debounced, setFilters])

  React.useEffect(()=>{
    if (theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [theme])

  return (
    <motion.header 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between gap-4 relative z-10"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#0ea5e9] flex items-center justify-center text-black font-bold text-lg glow-cyan relative"
          >
            <Zap className="w-6 h-6" />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#0ea5e9] opacity-0 animate-pulse-glow" />
          </motion.div>
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm font-bold text-neon-cyan"
            >
              VoltEdge
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xs text-slate-400 font-mono"
            >
              &gt; EV Fleet Intelligence
            </motion.div>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="ml-8 w-[500px]"
        >
          <Input value={query} onChange={setQuery} placeholder="Search by ID, model, location, status..." />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-3"
      >
        <Button 
          variant="ghost"
          onClick={()=>{
            const url = exportCSV(vehicles)
            if (url) {
              const a = document.createElement('a')
              a.href = url
              a.download = 'voltedge_export.csv'
              a.click()
              URL.revokeObjectURL(url)
            }
          }}
        >
          Export CSV
        </Button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-md bg-gradient-to-br from-[rgba(6,182,212,0.1)] to-[rgba(14,165,233,0.1)] border border-[rgba(6,182,212,0.2)] hover:border-[rgba(6,182,212,0.4)] transition glow-cyan" 
          onClick={toggleTheme} 
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-[#fbbf24]" /> : <Moon className="w-4 h-4 text-[#60a5fa]" />}
        </motion.button>
      </motion.div>
    </motion.header>
  )
}
