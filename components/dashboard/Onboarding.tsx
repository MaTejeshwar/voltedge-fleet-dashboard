"use client"
import React from 'react'

export default function Onboarding() {
  return (
    <div className="card p-6 rounded-lg flex items-center gap-4">
      <div className="w-20 h-20 rounded-md bg-gradient-to-br from-electric to-emerald flex items-center justify-center text-black font-bold">V</div>
      <div>
        <h3 className="text-lg font-semibold">Welcome to VoltEdge</h3>
        <p className="text-sm text-white/70">Quick tour: search, filter, click vehicle for details, export CSV, or open the command palette (Ctrl/Cmd+K).</p>
      </div>
    </div>
  )
}
