import { Server as SocketIOServer } from 'socket.io'
import { broadcastSCADAData, broadcastAlert } from '../websocket/websocketServer'

interface SCADADataPoint {
  assetId: string
  timestamp: number
  voltage: number
  current: number
  activePower: number
  reactivePower: number
  frequency: number
  temperature?: number
  sf6Pressure?: number
}

const assets = ['T1', 'T2', 'CB1', 'CB2', 'CB3', 'R1', 'R2']

let simulationInterval: NodeJS.Timeout | null = null

const generateRandomData = (assetId: string): SCADADataPoint => {
  const baseVoltage = assetId.startsWith('T') ? 400 : 220
  const baseCurrent = assetId.startsWith('T') ? 1200 : 800
  
  return {
    assetId,
    timestamp: Date.now(),
    voltage: baseVoltage + (Math.random() - 0.5) * 10,
    current: baseCurrent + (Math.random() - 0.5) * 100,
    activePower: (baseVoltage * baseCurrent * 0.95) / 1000 + (Math.random() - 0.5) * 50,
    reactivePower: (baseVoltage * baseCurrent * 0.2) / 1000 + (Math.random() - 0.5) * 20,
    frequency: 50 + (Math.random() - 0.5) * 0.1,
    temperature: assetId.startsWith('T') ? 65 + Math.random() * 20 : 40 + Math.random() * 10,
    sf6Pressure: assetId.startsWith('CB') ? 6 + (Math.random() - 0.5) * 0.5 : undefined
  }
}

const checkForAlerts = (data: SCADADataPoint, io: SocketIOServer): void => {
  // Temperature alert
  if (data.temperature && data.temperature > 80) {
    broadcastAlert(io, {
      id: `alert_${Date.now()}`,
      assetId: data.assetId,
      severity: data.temperature > 90 ? 'critical' : 'medium',
      message: `Temperature ${data.temperature.toFixed(1)}°C exceeds threshold`,
      timestamp: Date.now(),
      acknowledged: false
    })
  }

  // SF6 Pressure alert
  if (data.sf6Pressure && data.sf6Pressure < 5.5) {
    broadcastAlert(io, {
      id: `alert_${Date.now()}`,
      assetId: data.assetId,
      severity: 'high',
      message: `SF6 pressure ${data.sf6Pressure.toFixed(2)} bar below threshold`,
      timestamp: Date.now(),
      acknowledged: false
    })
  }

  // Voltage deviation alert
  const nominalVoltage = data.assetId.startsWith('T') ? 400 : 220
  const voltageDeviation = Math.abs((data.voltage - nominalVoltage) / nominalVoltage) * 100

  if (voltageDeviation > 5) {
    broadcastAlert(io, {
      id: `alert_${Date.now()}`,
      assetId: data.assetId,
      severity: 'medium',
      message: `Voltage deviation ${voltageDeviation.toFixed(1)}% from nominal`,
      timestamp: Date.now(),
      acknowledged: false
    })
  }
}

export const startSCADASimulation = (io: SocketIOServer): void => {
  const interval = parseInt(process.env.SCADA_SIMULATION_INTERVAL || '1000')

  console.log(`🔄 Starting SCADA data simulation (interval: ${interval}ms)`)

  simulationInterval = setInterval(() => {
    const scadaData: SCADADataPoint[] = assets.map(assetId => {
      const data = generateRandomData(assetId)
      
      // Randomly check for alerts (10% chance per cycle)
      if (Math.random() < 0.1) {
        checkForAlerts(data, io)
      }

      return data
    })

    // Broadcast to all connected clients
    broadcastSCADAData(io, {
      timestamp: Date.now(),
      data: scadaData
    })
  }, interval)
}

export const stopSCADASimulation = (): void => {
  if (simulationInterval) {
    clearInterval(simulationInterval)
    simulationInterval = null
    console.log('⏹️  SCADA simulation stopped')
  }
}
