export type ChargingStatus = 'Charging' | 'Idle' | 'Offline' | 'Maintenance'
export type VehicleStatus = 'Active' | 'Charging' | 'Idle' | 'Maintenance' | 'Offline'

export interface Vehicle {
  id: string
  manufacturer: string
  model: string
  batteryLevel: number
  batteryHealth: number
  chargingStatus: ChargingStatus
  vehicleStatus: VehicleStatus
  efficiencyScore: number
  temperature: number
  mileage: number
  region: string
  latitude: number
  longitude: number
  lastUpdated: string
  maintenanceRisk: number
  speed: number
  estimatedRange: number
  energyConsumption: number
  alerts: string[]
}
