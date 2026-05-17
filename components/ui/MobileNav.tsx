"use client"
import React from 'react'
import { Home, List, MapPin } from 'lucide-react'

export default function MobileNav(){
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md p-2 rounded-xl bg-white/4 flex items-center justify-around md:hidden">
      <button className="flex flex-col items-center text-xs">
        <Home className="w-5 h-5" />
        <span>Home</span>
      </button>
      <button className="flex flex-col items-center text-xs">
        <List className="w-5 h-5" />
        <span>Fleet</span>
      </button>
      <button className="flex flex-col items-center text-xs">
        <MapPin className="w-5 h-5" />
        <span>Map</span>
      </button>
    </nav>
  )
}
