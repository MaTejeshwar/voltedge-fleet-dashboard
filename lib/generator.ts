import { Vehicle } from '../types/vehicle'

const manufacturers = ['Tesla','Rivian','BYD','Hyundai','Kia','Lucid','Tata','Mahindra']
const modelsByMaker: Record<string,string[]> = {
  Tesla: ['Model S','Model 3','Model X','Model Y'],
  Rivian: ['R1T','R1S'],
  BYD: ['Han EV','Atto 3'],
  Hyundai: ['Ioniq 5','Ioniq 6','Kona EV'],
  Kia: ['EV6','Niro EV'],
  Lucid: ['Air'],
  Tata: ['Nexon EV','Tiago EV'],
  Mahindra: ['eVerito','eKUV']
}

const regions = [
  { name: 'North America', lat: [25, 49], lon: [-125, -66] },
  { name: 'Europe', lat: [35, 70], lon: [-10, 40] },
  { name: 'Asia', lat: [5, 55], lon: [60, 150] },
  { name: 'Australia', lat: [-45, -10], lon: [110, 155] },
  { name: 'South America', lat: [-55, 15], lon: [-82, -34] },
  { name: 'Africa', lat: [-35, 37], lon: [-18, 51] }
]

function rand(min: number, max: number) { return Math.random() * (max - min) + min }
function pick<T>(arr: T[]) { return arr[Math.floor(Math.random()*arr.length)] }
function chance(p: number) { return Math.random() < p }

export function generateVehicles(count = 150): Vehicle[] {
  const vehicles: Vehicle[] = []
  for (let i = 0; i < count; i++) {
    const manufacturer = pick(manufacturers)
    const model = pick(modelsByMaker[manufacturer])
    const region = pick(regions)
    const lat = +(rand(region.lat[0], region.lat[1]).toFixed(6))
    const lon = +(rand(region.lon[0], region.lon[1]).toFixed(6))
    const batteryLevel = Math.round(rand(8, 100))
    const batteryHealth = Math.round(rand(70, 100))
    const chargingStatus = chance(0.18) ? 'Charging' : (chance(0.03) ? 'Offline' : (chance(0.06)? 'Maintenance': 'Idle'))
    const vehicleStatus = chargingStatus === 'Charging' ? 'Charging' : (chance(0.8) ? 'Active' : 'Idle')
    const efficiencyScore = +(rand(50, 99).toFixed(1))
    const temperature = +(rand(-5, 45).toFixed(1))
    const mileage = Math.round(rand(1200, 120000))
    const maintenanceRisk = +(rand(0,1).toFixed(2))
    const speed = Math.round(rand(0, 120))
    const estimatedRange = Math.round((batteryLevel/100) * rand(150, 420))
    const energyConsumption = +(rand(12, 28).toFixed(2))
    const alerts: string[] = []
    if (batteryLevel < 12) alerts.push('Low Battery')
    if (temperature > 42) alerts.push('Overheating')
    if (maintenanceRisk > 0.9) alerts.push('High Maintenance Risk')

    vehicles.push({
      id: `EV-${(1000+i).toString().padStart(4,'0')}`,
      manufacturer,
      model,
      batteryLevel,
      batteryHealth,
      chargingStatus,
      vehicleStatus,
      efficiencyScore,
      temperature,
      mileage,
      region: region.name,
      latitude: lat,
      longitude: lon,
      lastUpdated: new Date(Date.now() - Math.floor(Math.random()*1000*60*60*24)).toISOString(),
      maintenanceRisk,
      speed,
      estimatedRange,
      energyConsumption,
      alerts
    })
  }
  return vehicles
}

// small util to mutate some vehicles to simulate live updates
export function mutateVehicles(vehicles: Vehicle[], percent = 0.06) {
  const n = Math.max(1, Math.floor(vehicles.length * percent))
  for (let i = 0; i < n; i++) {
    const idx = Math.floor(Math.random()*vehicles.length)
    const v = vehicles[idx]
    // mutate a few properties
    v.batteryLevel = Math.max(0, Math.min(100, v.batteryLevel - Math.round(rand(0, 8))))
    v.temperature = +(v.temperature + rand(-1, 1)).toFixed(1)
    v.speed = Math.max(0, Math.round(rand(0, 120)))
    if (v.batteryLevel < 12 && !v.alerts.includes('Low Battery')) v.alerts.push('Low Battery')
    v.lastUpdated = new Date().toISOString()
  }
  return vehicles
}
