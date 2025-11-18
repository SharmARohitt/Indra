export interface Asset {
  id: string
  name: string
  type: 'transformer' | 'breaker' | 'isolator' | 'busbar' | 'reactor' | 'ct' | 'cvt' | 'arrester' | 'gantry' | 'control-room'
  voltage: number
  current: number
  temperature: number
  status: 'normal' | 'warning' | 'critical'
  healthIndex: number
  position: { x: number; y: number; z: number }
  metadata?: {
    manufacturer?: string
    installDate?: string
    lastMaintenance?: string
    rating?: string
  }
}

export interface SCADAData {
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

export interface Alert {
  id: string
  assetId: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  message: string
  timestamp: number
  acknowledged: boolean
}

export interface SimulationScenario {
  id: string
  name: string
  type: 'short-circuit' | 'overload' | 'transformer-heating' | 'breaker-failure'
  description: string
  parameters: Record<string, any>
}

export interface MLPrediction {
  assetId: string
  predictionType: 'failure' | 'anomaly' | 'maintenance'
  probability: number
  timeframe: string
  recommendations: string[]
  confidence: number
}

export interface User {
  id: string
  username: string
  email: string
  role: 'admin' | 'operator' | 'engineer' | 'viewer'
  fullName: string
}

export interface DashboardMetrics {
  totalAssets: number
  activeAssets: number
  criticalAlerts: number
  warningAlerts: number
  averageHealthIndex: number
  totalLoad: number
  systemEfficiency: number
}
