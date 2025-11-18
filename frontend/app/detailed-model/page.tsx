'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Grid, Environment } from '@react-three/drei'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import DetailedSubstationScene from '@/components/three/DetailedSubstationScene'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface AssetMetadata {
  type: string
  rating?: string
  voltage?: string
  manufacturer?: string
  phase?: string
  groundingPoint?: string
  status?: string
}

export default function DetailedModelPage() {
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null)
  const [assetMetadata, setAssetMetadata] = useState<AssetMetadata | null>(null)
  const [wireframe, setWireframe] = useState(false)

  const handleAssetClick = (name: string, metadata: AssetMetadata) => {
    setSelectedAsset(name)
    setAssetMetadata(metadata)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-6">
      <div className="max-w-[1900px] mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <Link href="/digital-twin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <h1 className="text-4xl font-bold text-white">
                Detailed 3D Model - 400/220 kV EHV AIS Substation
              </h1>
            </div>
            <p className="text-slate-300">
              Industrial-grade digital twin with full component detail and interactive selection
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 3D Viewer */}
          <div className="lg:col-span-3">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm h-[850px]">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">3D Visualization</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant={wireframe ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setWireframe(!wireframe)}
                  >
                    {wireframe ? 'Solid' : 'Wireframe'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedAsset(null)
                      setAssetMetadata(null)
                    }}
                  >
                    Clear Selection
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="h-[calc(100%-80px)] relative">
                <Canvas shadows dpr={[1, 2]}>
                  <PerspectiveCamera makeDefault position={[70, 45, 70]} fov={50} />
                  
                  {/* Lighting Setup */}
                  <ambientLight intensity={0.5} />
                  <directionalLight
                    position={[80, 80, 60]}
                    intensity={1.5}
                    castShadow
                    shadow-mapSize={[4096, 4096]}
                    shadow-camera-left={-120}
                    shadow-camera-right={120}
                    shadow-camera-top={120}
                    shadow-camera-bottom={-120}
                    shadow-camera-near={0.5}
                    shadow-camera-far={300}
                  />
                  <directionalLight position={[-50, 40, -50]} intensity={0.6} color="#60A5FA" />
                  <pointLight position={[0, 30, 0]} intensity={0.8} color="#0EA5E9" distance={100} />

                  {/* Environment Lighting */}
                  <Environment preset="sunset" background={false} />

                  {/* Ground Reference Grid */}
                  <Grid
                    args={[200, 200]}
                    cellSize={5}
                    cellThickness={0.6}
                    cellColor="#475569"
                    sectionSize={25}
                    sectionThickness={1.2}
                    sectionColor="#3B82F6"
                    fadeDistance={250}
                    fadeStrength={1}
                    position={[0, -0.02, 0]}
                  />

                  {/* Main Detailed Substation Model */}
                  <DetailedSubstationScene onAssetClick={handleAssetClick} />

                  {/* Fog for depth */}
                  <fog attach="fog" args={['#0F172A', 100, 300]} />

                  {/* Orbit Controls */}
                  <OrbitControls
                    makeDefault
                    enableDamping
                    dampingFactor={0.05}
                    rotateSpeed={0.6}
                    panSpeed={0.8}
                    zoomSpeed={1.2}
                    maxPolarAngle={Math.PI / 2.05}
                    minDistance={15}
                    maxDistance={250}
                    target={[0, 8, 0]}
                  />
                </Canvas>

                {/* Viewport Controls Info */}
                <div className="absolute bottom-4 left-4 bg-slate-900/95 backdrop-blur-sm p-4 rounded-lg text-sm text-slate-300 border border-slate-700">
                  <div className="font-bold mb-2 text-indra-cyan">🎮 Navigation Controls</div>
                  <div className="space-y-1">
                    <div>🖱️ <span className="text-white">Left Click + Drag</span> → Rotate View</div>
                    <div>🖱️ <span className="text-white">Right Click + Drag</span> → Pan Camera</div>
                    <div>🖱️ <span className="text-white">Scroll Wheel</span> → Zoom In/Out</div>
                    <div>👆 <span className="text-white">Click Equipment</span> → View Details</div>
                  </div>
                </div>

                {/* Model Stats */}
                <div className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-sm p-3 rounded-lg text-xs text-slate-300 border border-slate-700">
                  <div className="font-semibold text-indra-cyan mb-1">📊 Model Info</div>
                  <div>Components: 150+</div>
                  <div>Voltage: 400/220 kV</div>
                  <div>Type: EHV AIS</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Asset Details & Legend Sidebar */}
          <div className="space-y-4">
            {/* Selected Asset Info */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <span>🔍</span> Asset Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedAsset && assetMetadata ? (
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs text-slate-400 uppercase font-semibold">Asset Name</div>
                      <div className="text-white font-bold text-lg">{selectedAsset}</div>
                    </div>

                    <div>
                      <div className="text-xs text-slate-400 uppercase font-semibold">Type</div>
                      <Badge variant="default" className="mt-1 bg-indra-blue">{assetMetadata.type}</Badge>
                    </div>

                    {assetMetadata.voltage && (
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Voltage Level</div>
                        <div className="text-indra-cyan font-bold text-xl">{assetMetadata.voltage}</div>
                      </div>
                    )}

                    {assetMetadata.rating && (
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Rating</div>
                        <div className="text-white font-semibold">{assetMetadata.rating}</div>
                      </div>
                    )}

                    {assetMetadata.phase && (
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Phase</div>
                        <Badge 
                          className="mt-1"
                          variant={
                            assetMetadata.phase === 'R' ? 'destructive' : 
                            assetMetadata.phase === 'Y' ? 'default' : 
                            'secondary'
                          }
                        >
                          Phase {assetMetadata.phase}
                        </Badge>
                      </div>
                    )}

                    {assetMetadata.manufacturer && (
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Manufacturer</div>
                        <div className="text-white">{assetMetadata.manufacturer}</div>
                      </div>
                    )}

                    {assetMetadata.groundingPoint && (
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Grounding</div>
                        <div className="text-green-400 font-semibold">✓ {assetMetadata.groundingPoint}</div>
                      </div>
                    )}

                    {assetMetadata.status && (
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Operational Status</div>
                        <Badge variant="outline" className="mt-1 border-green-500 text-green-400">
                          ● {assetMetadata.status}
                        </Badge>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-slate-400 text-center py-10">
                    <div className="text-5xl mb-3">🏭</div>
                    <div className="text-sm font-medium">No Asset Selected</div>
                    <div className="text-xs mt-1">Click any equipment in 3D view</div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Equipment Color Legend */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <span>🎨</span> Equipment Legend
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-gray-600 rounded shadow-sm"></div>
                  <span className="text-slate-300">Power Transformer</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-gray-700 rounded shadow-sm"></div>
                  <span className="text-slate-300">Circuit Breakers (SF6)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-slate-200 rounded shadow-sm"></div>
                  <span className="text-slate-300">Isolators / Disconnects</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-white rounded shadow-sm border border-slate-400"></div>
                  <span className="text-slate-300">Current Transformers</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-slate-400 rounded shadow-sm"></div>
                  <span className="text-slate-300">Lightning Arresters</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-zinc-300 rounded shadow-sm"></div>
                  <span className="text-slate-300">Aluminum Busbars</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded shadow-sm" style={{background: '#B87333'}}></div>
                  <span className="text-slate-300">Copper Grounding</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-zinc-700 rounded shadow-sm"></div>
                  <span className="text-slate-300">Control House</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-zinc-500 rounded shadow-sm"></div>
                  <span className="text-slate-300">Transmission Towers</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 bg-gray-500 rounded shadow-sm"></div>
                  <span className="text-slate-300">Steel Structures</span>
                </div>
              </CardContent>
            </Card>

            {/* Model Component Count */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <span>📊</span> Component Inventory
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-300">
                <div className="flex justify-between items-center">
                  <span>Power Transformers:</span>
                  <span className="font-bold text-indra-cyan">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Circuit Breakers:</span>
                  <span className="font-bold text-indra-cyan">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Isolators:</span>
                  <span className="font-bold text-indra-cyan">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Current Transformers:</span>
                  <span className="font-bold text-indra-cyan">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Lightning Arresters:</span>
                  <span className="font-bold text-indra-cyan">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Potential Transformers:</span>
                  <span className="font-bold text-indra-cyan">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Transmission Towers:</span>
                  <span className="font-bold text-indra-cyan">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Line Gantries:</span>
                  <span className="font-bold text-indra-cyan">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Lightning Masts:</span>
                  <span className="font-bold text-indra-cyan">4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Ground Bars:</span>
                  <span className="font-bold text-indra-cyan">4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Grounding Points:</span>
                  <span className="font-bold text-indra-cyan">50+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Control House:</span>
                  <span className="font-bold text-indra-cyan">1</span>
                </div>
                <div className="flex justify-between items-center pt-2 mt-2 border-t border-slate-600">
                  <span className="font-semibold">Total Assets:</span>
                  <span className="font-bold text-xl text-green-400">150+</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}