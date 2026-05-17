import { NextResponse } from 'next/server'
import { generateVehicles, mutateVehicles } from '../../../lib/generator'
import { Vehicle } from '../../../types/vehicle'

let cachedVehicles: Vehicle[] = []

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const count = parseInt(url.searchParams.get('count') || '150', 10)
    
    if (cachedVehicles.length === 0) {
      cachedVehicles = generateVehicles(count)
    } else {
      cachedVehicles = mutateVehicles(cachedVehicles)
    }

    const q = url.searchParams.get('q')
    if (q) {
      const qq = q.toLowerCase()
      const filtered = cachedVehicles.filter(v => 
        (v.id + ' ' + v.model + ' ' + v.region + ' ' + v.vehicleStatus + ' ' + v.manufacturer).toLowerCase().includes(qq)
      )
      return NextResponse.json({ vehicles: filtered })
    }
    return NextResponse.json({ vehicles: cachedVehicles })
  } catch (err) {
    return NextResponse.json({ error: 'failed to generate' }, { status: 500 })
  }
}
