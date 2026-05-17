"use client"
import { create } from 'zustand'
import { Vehicle } from '../types/vehicle'

type Filters = {
  q: string
  batteryMin: number
  batteryMax: number
  manufacturers: string[]
  regions: string[]
  statuses: string[]
}

type State = {
  vehicles: Vehicle[]
  setVehicles: (v: Vehicle[]) => void
  filters: Filters
  setFilters: (f: Partial<Filters>) => void
  selectedVehicle: Vehicle | null
  setSelected: (v: Vehicle | null) => void
  theme: 'dark' | 'light'
  setTheme: (t: 'dark' | 'light') => void
  toggleTheme: () => void
}

export const useStore = create<State>((set) => ({
  vehicles: [],
  setVehicles: (v) => set({ vehicles: v }),
  filters: { q: '', batteryMin: 0, batteryMax: 100, manufacturers: [], regions: [], statuses: [] },
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
  selectedVehicle: null,
  setSelected: (v) => set({ selectedVehicle: v }),
  theme: 'dark',
  setTheme: (t) => set({ theme: t }),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' }))
}))

export default useStore
