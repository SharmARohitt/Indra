'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'

interface SubstationSceneProps {
  onAssetClick: (asset: any) => void
  wireframe: boolean
}

// Transformer Component
function Transformer({ position, name, status }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current && status === 'warning') {
      meshRef.current.material.emissive.setHex(0xffaa00)
      meshRef.current.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={[9, 7, 5]} />
        <meshStandardMaterial
          color={status === 'warning' ? '#ff8800' : '#00aaff'}
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>
      {/* Bushings */}
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

// Circuit Breaker Component
function CircuitBreaker({ position, name }: any) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.8, 0.8, 4]} />
        <meshStandardMaterial color="#4ECDC4" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

// Busbar Component
function Busbar({ start, end }: any) {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)]
  const geometry = new THREE.BufferGeometry().setFromPoints(points)

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#FFD600" linewidth={3} />
    </line>
  )
}

// Gantry Structure
function Gantry({ position }: any) {
  return (
    <group position={position}>
      {/* Vertical poles */}
      <mesh position={[-5, 7, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 14]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      <mesh position={[5, 7, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 14]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      {/* Horizontal beam */}
      <mesh position={[0, 14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 10]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
    </group>
  )
}

// Ground Plane
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
    </mesh>
  )
}

export default function SubstationScene({ onAssetClick, wireframe }: SubstationSceneProps) {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[40, 30, 40]} fov={50} />
      
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[20, 40, 20]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-20, 20, -20]} intensity={0.5} color="#00D4FF" />
      
      {/* Environment */}
      <Environment preset="night" />
      
      {/* Ground */}
      <Ground />
      
      {/* Substation Assets */}
      <Transformer position={[0, 3.5, 0]} name="T1" status="normal" />
      <Transformer position={[20, 3.5, 0]} name="T2" status="warning" />
      <CircuitBreaker position={[-10, 2, 5]} name="CB1" />
      <CircuitBreaker position={[10, 2, 5]} name="CB2" />
      <CircuitBreaker position={[30, 2, 5]} name="CB3" />
      
      {/* Gantries */}
      <Gantry position={[0, 0, 10]} />
      <Gantry position={[20, 0, 10]} />
      
      {/* Busbars */}
      <Busbar start={[-10, 8, 10]} end={[30, 8, 10]} />
      <Busbar start={[-10, 10, 10]} end={[30, 10, 10]} />
      
      {/* Grid Helper */}
      <gridHelper args={[100, 50, '#0066FF', '#003380']} />
      
      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={10}
        maxDistance={100}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}
