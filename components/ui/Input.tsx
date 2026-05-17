"use client"
import React from 'react'
import { Search } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Input({ value, onChange, placeholder='Search' }: { value: string, onChange: (v: string)=>void, placeholder?: string }) {
  const [focused, setFocused] = React.useState(false)
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`flex items-center gap-3 rounded-lg transition-all duration-300 relative group ${
        focused 
          ? 'bg-gradient-to-r from-[rgba(6,182,212,0.15)] to-[rgba(14,165,233,0.1)] border border-[#06b6d4]' 
          : 'bg-gradient-to-r from-[rgba(6,182,212,0.05)] to-[rgba(14,165,233,0.02)] border border-[rgba(6,182,212,0.15)]'
      }`}
    >
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9] opacity-0 group-focus-within:opacity-[0.03] transition-opacity duration-300" />
      <Search className={`w-4 h-4 ml-3 transition-all ${focused ? 'text-[#06b6d4]' : 'text-slate-500'}`} />
      <input 
        value={value} 
        onChange={(e)=>onChange(e.target.value)}
        onFocus={()=>setFocused(true)}
        onBlur={()=>setFocused(false)}
        placeholder={placeholder} 
        className="bg-transparent outline-none w-full text-sm py-3 pr-4 relative z-10 placeholder-slate-600 text-slate-100"
      />
      {focused && (
        <motion.div 
          layoutId="search-glow"
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 20px rgba(6, 182, 212, 0.1), 0 0 20px rgba(6, 182, 212, 0.2)'
          }}
        />
      )}
    </motion.div>
  )
}
