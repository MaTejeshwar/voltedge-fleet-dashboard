"use client"
import React from 'react'
import { motion } from 'framer-motion'

export default function AnimatedBattery({ percent = 75, size = 48 }: { percent?: number, size?: number }) {
  const r = 20
  const c = 2 * Math.PI * r
  const stroke = 6
  const offset = c - (percent/100) * c
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <g transform="translate(24,24)">
        <circle r={r} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)" strokeWidth={2} />
        <motion.circle
          r={r}
          stroke="url(#g1)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="transparent"
          strokeDasharray={`${c}`}
          strokeDashoffset={offset}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: 'spring', stiffness: 90, damping: 12 }}
        />
        <text x="0" y="4" textAnchor="middle" fontSize="10" fill="white">{percent}%</text>
      </g>
    </svg>
  )
}
