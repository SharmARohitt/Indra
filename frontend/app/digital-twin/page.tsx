'use client'

import { useState, useEffect, Suspense } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Maximize2, 
  Grid3x3, 
  Eye, 
  Thermometer,
  Zap,
  Wind,
  AlertTriangle
} from 'lucide-react'

// Dynamic import for Three.js scene
const DetailedSubstationScene = dynamic(
  () => import('@/components/three/DetailedSubstationScene'),
  { 
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-indra-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Loading 3D Digital Twin...</p>
      </div>
    </div>
  }
)

interface AssetData {
  id: string
  name: string
  type: string
  voltage: number
  current: number
  temperature: number
  status: 'normal' | 'warning' | 'critical'
  sf6Pressure?: number
}

interface AssetMetadata {
  type: string
  rating?: string
  voltage?: string
  manufacturer?: string
  phase?: string
  groundingPoint?: string
  status?: string
}

export default function DigitalTwinPage() {
  const [selectedAsset, setSelectedAsset] = useState<AssetData | null>(null)
  const [wireframeMode, setWireframeMode] = useState(false)
  const [assets, setAssets] = useState<AssetData[]>([])

  // Handle asset selection from 3D scene
  const handleAssetClick = (name: string, metadata: AssetMetadata) => {
    // Convert 3D scene metadata to our AssetData format
    const mockAssetData: AssetData = {
      id: name,
      name: name,
      type: metadata.type,
      voltage: metadata.voltage ? parseFloat(metadata.voltage) : 400.5,
      current: 1250.3 + Math.random() * 500,
      temperature: 45 + Math.random() * 40,
      status: metadata.status === 'warning' ? 'warning' : 'normal',
      ...(metadata.type === 'breaker' && { sf6Pressure: 6.2 })
    }
    setSelectedAsset(mockAssetData)
  }

  useEffect(() => {
    // Simulated asset data - in production, this comes from WebSocket
    const mockAssets: AssetData[] = [
      {
        id: 'T1',
        name: 'Power Transformer T1',
        type: 'transformer',
        voltage: 400.5,
        current: 1250.3,
        temperature: 68.5,
        status: 'normal',
      },
      {
        id: 'CB1',
        name: 'Circuit Breaker CB1',
        type: 'breaker',
        voltage: 220.2,
        current: 850.7,
        temperature: 45.2,
        status: 'normal',
        sf6Pressure: 6.2,
      },
      {
        id: 'T2',
        name: 'Power Transformer T2',
        type: 'transformer',
        voltage: 401.2,
        current: 1320.5,
        temperature: 82.3,
        status: 'warning',
      },
    ]
    setAssets(mockAssets)
  }, [])

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">3D Digital Twin</h1>
              <p className="text-sm text-gray-400">400/220 kV EHV Substation - Real-Time Visualization</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setWireframeMode(!wireframeMode)}
            >
              <Grid3x3 className="w-4 h-4 mr-2" />
              {wireframeMode ? 'Solid' : 'Wireframe'}
            </Button>
            <Button variant="outline" size="sm">
              <Maximize2 className="w-4 h-4 mr-2" />
              Fullscreen
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* 3D Scene */}
        <div className="flex-1 relative">
          <Suspense fallback={<div>Loading...</div>}>
            <DetailedSubstationScene
              onAssetClick={handleAssetClick}
            />
          </Suspense>
        </div>

        {/* Side Panel */}
        <aside className="w-96 border-l border-white/10 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Asset Details */}
            {selectedAsset ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{selectedAsset.name}</CardTitle>
                        <p className="text-sm text-gray-400 mt-1">{selectedAsset.id}</p>
                      </div>
                      <Badge variant={
                        selectedAsset.status === 'normal' ? 'success' :
                        selectedAsset.status === 'warning' ? 'warning' : 'destructive'
                      }>
                        {selectedAsset.status.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-voltage-400" />
                        <span className="text-sm text-gray-400">Voltage</span>
                      </div>
                      <span className="font-semibold">{selectedAsset.voltage.toFixed(2)} kV</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-indra-cyan" />
                        <span className="text-sm text-gray-400">Current</span>
                      </div>
                      <span className="font-semibold">{selectedAsset.current.toFixed(2)} A</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Thermometer className="w-4 h-4 text-red-400" />
                        <span className="text-sm text-gray-400">Temperature</span>
                      </div>
                      <span className={`font-semibold ${
                        selectedAsset.temperature > 80 ? 'text-red-400' : ''
                      }`}>
                        {selectedAsset.temperature.toFixed(1)} °C
                      </span>
                    </div>

                    {selectedAsset.sf6Pressure && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Wind className="w-4 h-4 text-indra-green" />
                          <span className="text-sm text-gray-400">SF6 Pressure</span>
                        </div>
                        <span className="font-semibold">{selectedAsset.sf6Pressure.toFixed(2)} bar</span>
                      </div>
                    )}

                    {selectedAsset.status !== 'normal' && (
                      <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start space-x-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-semibold text-yellow-400">Warning</p>
                          <p className="text-gray-400 mt-1">
                            Temperature exceeds normal operating range. Recommend inspection.
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <Eye className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Select an asset in the 3D view to see details</p>
                </CardContent>
              </Card>
            )}

            {/* Asset List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">All Assets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {assets.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      selectedAsset?.id === asset.id
                        ? 'bg-indra-blue/20 border-indra-blue'
                        : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{asset.name}</span>
                      <Badge variant={
                        asset.status === 'normal' ? 'success' :
                        asset.status === 'warning' ? 'warning' : 'destructive'
                      } className="text-xs">
                        {asset.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-400 mt-1">{asset.id}</div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  )
}
