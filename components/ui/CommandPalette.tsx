"use client"
import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../store/useStore'
import { exportCSV } from '../../lib/utils'
import { Terminal, ArrowRight } from 'lucide-react'

export default function CommandPalette({ open, onClose }: { open: boolean, onClose: () => void }) {
  const [q, setQ] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const toggleTheme = useStore(state => state.toggleTheme)
  const vehicles = useStore(state => state.vehicles)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = [
    {
      id: 'focus-search',
      label: 'Focus Search',
      shortcut: 'S',
      action: () => {
        const el = document.querySelector('input[placeholder^="Search"]') as HTMLInputElement | null
        el?.focus()
      }
    },
    {
      id: 'export-csv',
      label: 'Export CSV',
      shortcut: 'E',
      action: () => {
        const url = exportCSV(vehicles)
        if (url) {
          const a = document.createElement('a')
          a.href = url
          a.download = 'voltedge_export.csv'
          a.click()
          URL.revokeObjectURL(url)
        }
      }
    },
    {
      id: 'toggle-theme',
      label: 'Toggle Theme',
      shortcut: 'T',
      action: () => {
        toggleTheme()
      }
    }
  ].filter(c => c.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQ('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % commands.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + commands.length) % commands.length)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (commands[selectedIndex]) {
          commands[selectedIndex].action()
          onClose()
        }
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, selectedIndex, commands, onClose])

  if (!open) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose} 
          className="absolute inset-0 bg-black/75 backdrop-blur-sm" 
        />
        
        {/* Palette Container */}
        <motion.div 
          initial={{ y: -20, scale: 0.98, opacity: 0 }} 
          animate={{ y: 0, scale: 1, opacity: 1 }}
          exit={{ y: -20, scale: 0.98, opacity: 0 }}
          className="relative z-10 w-full max-w-xl"
        >
          <div className="card p-4 rounded-xl border border-[rgba(6,182,212,0.25)] bg-[#0f172a] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 border-b border-[rgba(6,182,212,0.15)] pb-3">
              <Terminal className="w-5 h-5 text-[#06b6d4]" />
              <input 
                ref={inputRef}
                value={q} 
                onChange={(e) => {
                  setQ(e.target.value)
                  setSelectedIndex(0)
                }} 
                placeholder="Type a command or filter list..." 
                className="w-full bg-transparent text-slate-100 outline-none text-sm placeholder-slate-500 font-mono" 
              />
            </div>
            
            <div className="mt-3 max-h-60 overflow-y-auto space-y-1">
              {commands.length === 0 ? (
                <div className="p-3 text-xs text-slate-500 font-mono text-center">No commands found</div>
              ) : (
                commands.map((c, index) => {
                  const isActive = index === selectedIndex
                  return (
                    <motion.div 
                      key={c.id} 
                      onClick={() => {
                        c.action()
                        onClose()
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`p-2.5 rounded-lg flex items-center justify-between cursor-pointer font-mono text-xs transition-all ${
                        isActive 
                          ? 'bg-gradient-to-r from-[rgba(6,182,212,0.15)] to-[rgba(14,165,233,0.05)] text-neon-cyan border-l-2 border-[#06b6d4] pl-2' 
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isActive && <ArrowRight className="w-3.5 h-3.5 text-[#06b6d4]" />}
                        <span>{c.label}</span>
                      </div>
                      <kbd className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-500 border border-slate-700 shadow font-mono">
                        {c.shortcut}
                      </kbd>
                    </motion.div>
                  )
                })
              )}
            </div>
            
            <div className="mt-3 border-t border-[rgba(6,182,212,0.1)] pt-2.5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <div>Use <kbd className="bg-slate-800 px-1 py-0.5 rounded">↑↓</kbd> to navigate, <kbd className="bg-slate-800 px-1 py-0.5 rounded">Enter</kbd> to select</div>
              <div>Press <kbd className="bg-slate-800 px-1 py-0.5 rounded">ESC</kbd> to close</div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
