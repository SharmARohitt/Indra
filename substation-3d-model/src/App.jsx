import { Suspense, useState } from 'react'
import { Html, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import Ground from './components/Ground'
import Transformer from './components/Transformer'
import CircuitBreaker from './components/CircuitBreaker'
import ControlHouse from './components/ControlHouse'
import Fence from './components/Fence'
import LightningMast from './components/LightningMast'
import Busbar from './components/Busbar'
import Gantry from './components/Gantry'
import TransmissionTower from './components/TransmissionTower'

export default function App() {
  const [selectedObject, setSelectedObject] = useState(null)

  const handleObjectClick = (object) => {
    setSelectedObject(object)
  }

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[100, 100, 50]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      {/* Main Substation Components */}
      <Ground onClick={() => handleObjectClick({type: 'ground', name: 'Ground Grid'})} />
      
      <Transformer 
        position={[0, 0, 0]} 
        onClick={() => handleObjectClick({type: 'transformer', name: '400/220kV Power Transformer'})}
      />
      
      <CircuitBreaker 
        position={[10, 0, 0]} 
        onClick={() => handleObjectClick({type: 'breaker', name: 'SF6 Circuit Breaker'})}
      />
      
      <ControlHouse 
        position={[30, 0, 20]}
        onClick={() => handleObjectClick({type: 'building', name: 'Control House'})}
      />
      
      <Fence 
        position={[0, 0, 0]}
        onClick={() => handleObjectClick({type: 'fence', name: 'Perimeter Fence'})}
      />
      
      <LightningMast 
        position={[25, 0, 25]}
        onClick={() => handleObjectClick({type: 'lightning', name: 'Lightning Protection Mast'})}
      />
      
      <Busbar 
        position={[0, 5, 10]}
        onClick={() => handleObjectClick({type: 'busbar', name: '400kV Busbar'})}
      />
      
      <Gantry 
        position={[0, 0, -30]}
        rotation={[0, Math.PI, 0]}
        onClick={() => handleObjectClick({type: 'gantry', name: 'Line Gantry'})}
      />
      
      <TransmissionTower 
        position={[0, 0, -60]}
        onClick={() => handleObjectClick({type: 'tower', name: 'Transmission Tower'})}
      />

      {/* Info Panel */}
      {selectedObject && (
        <Html position={[-40, 30, 0]}>
          <div className="info-panel">
            <h3>{selectedObject.name}</h3>
            <p>Type: {selectedObject.type}</p>
            <p>Status: Operational</p>
            <p>Voltage: {selectedObject.type === 'transformer' ? '400/220kV' : '400kV'}</p>
          </div>
        </Html>
      )}
    </>
  )
}
