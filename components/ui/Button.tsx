"use client"
import React from 'react'
import clsx from 'clsx'
import { motion } from 'framer-motion'

type Props = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { 
  variant?: 'primary'|'ghost'
  children: React.ReactNode
}

export default function Button({ variant='primary', className, children, ...props }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={clsx('px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 font-mono uppercase tracking-wide', className, {
        'bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9] text-black glow-cyan hover:shadow-lg': variant === 'primary',
        'bg-[rgba(6,182,212,0.05)] border border-[rgba(6,182,212,0.2)] text-slate-100 hover:bg-[rgba(6,182,212,0.1)] hover:border-[#06b6d4]': variant === 'ghost'
      })}
      {...(props as any)}
    >
      {children}
    </motion.button>
  )
}
