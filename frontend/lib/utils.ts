import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatVoltage(voltage: number): string {
  return `${voltage.toFixed(2)} kV`
}

export function formatCurrent(current: number): string {
  return `${current.toFixed(2)} A`
}

export function formatTemperature(temp: number): string {
  return `${temp.toFixed(1)} °C`
}

export function formatPressure(pressure: number): string {
  return `${pressure.toFixed(2)} bar`
}

export function getStatusColor(status: 'normal' | 'warning' | 'critical'): string {
  switch (status) {
    case 'normal':
      return 'text-green-400'
    case 'warning':
      return 'text-yellow-400'
    case 'critical':
      return 'text-red-400'
    default:
      return 'text-gray-400'
  }
}

export function getStatusBadgeClass(status: 'normal' | 'warning' | 'critical'): string {
  switch (status) {
    case 'normal':
      return 'status-normal'
    case 'warning':
      return 'status-warning'
    case 'critical':
      return 'status-critical'
    default:
      return ''
  }
}

export function calculateHealthIndex(metrics: {
  temperature: number
  vibration: number
  oilQuality: number
  loadFactor: number
}): number {
  // Simplified health index calculation
  const weights = {
    temperature: 0.3,
    vibration: 0.25,
    oilQuality: 0.25,
    loadFactor: 0.2
  }
  
  const normalizedTemp = Math.max(0, 100 - (metrics.temperature / 100) * 100)
  const normalizedVib = Math.max(0, 100 - metrics.vibration)
  const normalizedOil = metrics.oilQuality
  const normalizedLoad = Math.max(0, 100 - Math.abs(metrics.loadFactor - 75))
  
  const healthIndex = 
    normalizedTemp * weights.temperature +
    normalizedVib * weights.vibration +
    normalizedOil * weights.oilQuality +
    normalizedLoad * weights.loadFactor
  
  return Math.round(healthIndex)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}
