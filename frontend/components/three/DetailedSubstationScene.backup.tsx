'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Box, Cylinder, Sphere, Cone } from '@react-three/drei'

// Asset metadata type
interface AssetMetadata {
  type: string
  rating?: string
  voltage?: string
  manufacturer?: string
  phase?: string
  groundingPoint?: string
  status?: string
}

// Component props with selection callback
interface DetailedSubstationSceneProps {
  onAssetClick?: (name: string, metadata: AssetMetadata) => void
}

export default function DetailedSubstationScene({ onAssetClick }: DetailedSubstationSceneProps) {
  const groupRef = useRef<THREE.Group>(null)

  // Utility function to create clickable mesh with metadata
  const createClickableMesh = (name: string, metadata: AssetMetadata) => {
    return {
      onClick: () => onAssetClick?.(name, metadata),
      onPointerOver: (e: any) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      },
      onPointerOut: () => {
        document.body.style.cursor = 'auto'
      },
      name
    }
  }

  return (
    <group ref={groupRef}>
      {/* ========== GROUND & BASE ========== */}
      
      {/* Crushed Rock Ground Surface (80m x 120m) */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 80]} />
        <meshStandardMaterial 
          color="#8B8680" 
          roughness={0.9} 
          metalness={0.1}
        />
      </mesh>

      {/* Ground Grid (Visible Copper Mesh) */}
      <GroundGrid />

      {/* Perimeter Fence */}
      <PerimeterFence onAssetClick={onAssetClick} />

      {/* ========== TRANSMISSION TOWERS ========== */}
      <TransmissionTower position={[-50, 0, -30]} onAssetClick={onAssetClick} towerNumber={1} />
      <TransmissionTower position={[50, 0, -30]} onAssetClick={onAssetClick} towerNumber={2} />

      {/* ========== LINE GANTRIES ========== */}
      <LineGantry position={[-30, 0, -15]} onAssetClick={onAssetClick} gantryNumber={1} />
      <LineGantry position={[30, 0, -15]} onAssetClick={onAssetClick} gantryNumber={2} />

      {/* ========== MAIN POWER TRANSFORMER ========== */}
      <PowerTransformer position={[0, 0, 0]} onAssetClick={onAssetClick} />

      {/* ========== CIRCUIT BREAKERS ========== */}
      <CircuitBreaker position={[-15, 0, -5]} phase="R" onAssetClick={onAssetClick} />
      <CircuitBreaker position={[-15, 0, 0]} phase="Y" onAssetClick={onAssetClick} />
      <CircuitBreaker position={[-15, 0, 5]} phase="B" onAssetClick={onAssetClick} />

      {/* ========== ISOLATORS (DISCONNECT SWITCHES) ========== */}
      <Isolator position={[-20, 0, -5]} phase="R" onAssetClick={onAssetClick} />
      <Isolator position={[-20, 0, 0]} phase="Y" onAssetClick={onAssetClick} />
      <Isolator position={[-20, 0, 5]} phase="B" onAssetClick={onAssetClick} />

      {/* ========== CURRENT TRANSFORMERS ========== */}
      <CurrentTransformer position={[-25, 0, -5]} phase="R" onAssetClick={onAssetClick} />
      <CurrentTransformer position={[-25, 0, 0]} phase="Y" onAssetClick={onAssetClick} />
      <CurrentTransformer position={[-25, 0, 5]} phase="B" onAssetClick={onAssetClick} />

      {/* ========== POTENTIAL TRANSFORMERS ========== */}
      <PotentialTransformer position={[-10, 0, -10]} onAssetClick={onAssetClick} />

      {/* ========== LIGHTNING ARRESTERS ========== */}
      <LightningArrester position={[-8, 0, -12]} phase="R" onAssetClick={onAssetClick} />
      <LightningArrester position={[-8, 0, -10]} phase="Y" onAssetClick={onAssetClick} />
      <LightningArrester position={[-8, 0, -8]} phase="B" onAssetClick={onAssetClick} />

      {/* ========== BUSBAR SYSTEM ========== */}
      <BusbarSystem position={[-25, 6, 0]} onAssetClick={onAssetClick} />

      {/* ========== CONTROL HOUSE ========== */}
      <ControlHouse position={[25, 0, 15]} onAssetClick={onAssetClick} />

      {/* ========== SCADA PANEL ========== */}
      <SCADAPanel position={[20, 0, 10]} onAssetClick={onAssetClick} />

      {/* ========== LIGHTNING PROTECTION MASTS ========== */}
      <LightningMast position={[-40, 0, 30]} mastNumber={1} onAssetClick={onAssetClick} />
      <LightningMast position={[40, 0, 30]} mastNumber={2} onAssetClick={onAssetClick} />
      <LightningMast position={[-40, 0, -25]} mastNumber={3} onAssetClick={onAssetClick} />
      <LightningMast position={[40, 0, -25]} mastNumber={4} onAssetClick={onAssetClick} />

      {/* ========== GROUND BARS ========== */}
      <GroundBar position={[-30, 0.1, -10]} onAssetClick={onAssetClick} barNumber={1} />
      <GroundBar position={[30, 0.1, -10]} onAssetClick={onAssetClick} barNumber={2} />
      <GroundBar position={[-30, 0.1, 10]} onAssetClick={onAssetClick} barNumber={3} />
      <GroundBar position={[30, 0.1, 10]} onAssetClick={onAssetClick} barNumber={4} />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[50, 50, 50]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 20, 0]} intensity={0.5} color="#00D4FF" />
    </group>
  )
}

// ========== GROUND GRID COMPONENT ==========
function GroundGrid() {
  const lines: JSX.Element[] = []
  const spacing = 5
  const width = 120
  const height = 80

  // Horizontal lines
  for (let z = -height / 2; z <= height / 2; z += spacing) {
    lines.push(
      <mesh key={`h-${z}`} position={[0, 0, z]}>
        <boxGeometry args={[width, 0.05, 0.1]} />
        <meshStandardMaterial color="#B87333" metalness={0.8} roughness={0.2} />
      </mesh>
    )
  }

  // Vertical lines
  for (let x = -width / 2; x <= width / 2; x += spacing) {
    lines.push(
      <mesh key={`v-${x}`} position={[x, 0, 0]}>
        <boxGeometry args={[0.1, 0.05, height]} />
        <meshStandardMaterial color="#B87333" metalness={0.8} roughness={0.2} />
      </mesh>
    )
  }

  return <group position={[0, 0.01, 0]}>{lines}</group>
}

// ========== PERIMETER FENCE ==========
function PerimeterFence({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const fencePosts: JSX.Element[] = []
  const spacing = 10
  const height = 3
  const width = 120
  const depth = 80

  // Front and back fences
  for (let x = -width / 2; x <= width / 2; x += spacing) {
    // Front
    fencePosts.push(
      <group key={`ff-${x}`} position={[x, height / 2, -depth / 2]}>
        <Box args={[0.15, height, 0.15]} castShadow>
          <meshStandardMaterial color="#4A5568" metalness={0.6} />
        </Box>
        {/* Ground connection */}
        <Cylinder args={[0.05, 0.05, 0.3]} position={[0, -height / 2 - 0.15, 0]}>
          <meshStandardMaterial color="#B87333" metalness={0.8} />
        </Cylinder>
      </group>
    )
    // Back
    fencePosts.push(
      <group key={`fb-${x}`} position={[x, height / 2, depth / 2]}>
        <Box args={[0.15, height, 0.15]} castShadow>
          <meshStandardMaterial color="#4A5568" metalness={0.6} />
        </Box>
        <Cylinder args={[0.05, 0.05, 0.3]} position={[0, -height / 2 - 0.15, 0]}>
          <meshStandardMaterial color="#B87333" metalness={0.8} />
        </Cylinder>
      </group>
    )
  }

  // Side fences
  for (let z = -depth / 2; z <= depth / 2; z += spacing) {
    // Left
    fencePosts.push(
      <group key={`fl-${z}`} position={[-width / 2, height / 2, z]}>
        <Box args={[0.15, height, 0.15]} castShadow>
          <meshStandardMaterial color="#4A5568" metalness={0.6} />
        </Box>
        <Cylinder args={[0.05, 0.05, 0.3]} position={[0, -height / 2 - 0.15, 0]}>
          <meshStandardMaterial color="#B87333" metalness={0.8} />
        </Cylinder>
      </group>
    )
    // Right
    fencePosts.push(
      <group key={`fr-${z}`} position={[width / 2, height / 2, z]}>
        <Box args={[0.15, height, 0.15]} castShadow>
          <meshStandardMaterial color="#4A5568" metalness={0.6} />
        </Box>
        <Cylinder args={[0.05, 0.05, 0.3]} position={[0, -height / 2 - 0.15, 0]}>
          <meshStandardMaterial color="#B87333" metalness={0.8} />
        </Cylinder>
      </group>
    )
  }

  return <group>{fencePosts}</group>
}

// ========== TRANSMISSION TOWER ==========
function TransmissionTower({ position, towerNumber, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Tower Structure - Lattice Design */}
      <group>
        {/* Main vertical legs */}
        <Box args={[0.3, 25, 0.3]} position={[-1.5, 12.5, -1.5]} castShadow>
          <meshStandardMaterial color="#A0AEC0" metalness={0.7} />
        </Box>
        <Box args={[0.3, 25, 0.3]} position={[1.5, 12.5, -1.5]} castShadow>
          <meshStandardMaterial color="#A0AEC0" metalness={0.7} />
        </Box>
        <Box args={[0.3, 25, 0.3]} position={[-1.5, 12.5, 1.5]} castShadow>
          <meshStandardMaterial color="#A0AEC0" metalness={0.7} />
        </Box>
        <Box args={[0.3, 25, 0.3]} position={[1.5, 12.5, 1.5]} castShadow>
          <meshStandardMaterial color="#A0AEC0" metalness={0.7} />
        </Box>

        {/* Cross arms at different heights */}
        {[20, 22, 24].map((h, i) => (
          <group key={i}>
            {/* Horizontal cross arm */}
            <Box args={[8, 0.3, 0.3]} position={[0, h, 0]}>
              <meshStandardMaterial color="#A0AEC0" metalness={0.7} />
            </Box>
            
            {/* Insulator strings - 3 phases */}
            {[-2.5, 0, 2.5].map((offset, phaseIdx) => (
              <group key={phaseIdx} position={[offset, h - 1.5, 0]}>
                {/* Insulator discs */}
                {Array.from({ length: 15 }).map((_, idx) => (
                  <Cylinder
                    key={idx}
                    args={[0.15, 0.12, 0.08]}
                    position={[0, -idx * 0.1, 0]}
                  >
                    <meshStandardMaterial color="#F0F0F0" roughness={0.3} />
                  </Cylinder>
                ))}
                
                {/* Conductor clamp at bottom */}
                <Sphere args={[0.08]} position={[0, -1.8, 0]}>
                  <meshStandardMaterial color="#B87333" metalness={0.9} />
                </Sphere>
              </group>
            ))}
          </group>
        ))}

        {/* Shield wire (lightning protection) */}
        <Cylinder args={[0.02, 0.02, 20]} position={[0, 26, 0]}>
          <meshStandardMaterial color="#708090" metalness={0.8} />
        </Cylinder>
      </group>
    </group>
  )
}

// ========== LINE GANTRY ==========
function LineGantry({ position, gantryNumber, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Vertical supports */}
      <Cylinder args={[0.3, 0.3, 12]} position={[-4, 6, 0]} castShadow>
        <meshStandardMaterial color="#718096" metalness={0.7} />
      </Cylinder>
      <Cylinder args={[0.3, 0.3, 12]} position={[4, 6, 0]} castShadow>
        <meshStandardMaterial color="#718096" metalness={0.7} />
      </Cylinder>

      {/* Horizontal beam */}
      <Box args={[10, 0.4, 0.4]} position={[0, 12, 0]} castShadow>
        <meshStandardMaterial color="#718096" metalness={0.7} />
      </Box>

      {/* Suspension insulators */}
      {[-3, 0, 3].map((x, idx) => (
        <group key={idx} position={[x, 11, 0]}>
          {Array.from({ length: 10 }).map((_, i) => (
            <Cylinder key={i} args={[0.12, 0.1, 0.06]} position={[0, -i * 0.08, 0]}>
              <meshStandardMaterial color="#F5F5F5" roughness={0.2} />
            </Cylinder>
          ))}
        </group>
      ))}
    </group>
  )
}

// ========== POWER TRANSFORMER (400/220kV) ==========
function PowerTransformer({ position, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Main transformer tank */}
      <Box args={[6, 4, 4]} position={[0, 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#4A5568" metalness={0.5} roughness={0.3} />
      </Box>

      {/* Radiators (cooling fins) */}
      {[-3.5, 3.5].map((x) =>
        Array.from({ length: 8 }).map((_, i) => (
          <Box key={i} args={[0.4, 3.5, 0.1]} position={[x, 2, -1.8 + i * 0.5]} castShadow>
            <meshStandardMaterial color="#6B7280" metalness={0.6} />
          </Box>
        ))
      )}

      {/* HV Bushings (400kV) - Red, Yellow, Blue */}
      {[
        { pos: [-2, 5, 1], color: '#EF4444' }, // Red
        { pos: [0, 5, 1], color: '#FBBF24' },   // Yellow
        { pos: [2, 5, 1], color: '#3B82F6' }    // Blue
      ].map((bushing, idx) => (
        <group key={idx} position={bushing.pos}>
          <Cylinder args={[0.3, 0.25, 2]} castShadow>
            <meshStandardMaterial color="#FFFFFF" roughness={0.1} />
          </Cylinder>
          <Cylinder args={[0.15, 0.15, 0.3]} position={[0, 1.2, 0]}>
            <meshStandardMaterial color={bushing.color} metalness={0.8} />
          </Cylinder>
        </group>
      ))}

      {/* LV Bushings (220kV) */}
      {[
        { pos: [-2, 5, -1], color: '#EF4444' },
        { pos: [0, 5, -1], color: '#FBBF24' },
        { pos: [2, 5, -1], color: '#3B82F6' }
      ].map((bushing, idx) => (
        <group key={idx} position={bushing.pos}>
          <Cylinder args={[0.25, 0.2, 1.5]} castShadow>
            <meshStandardMaterial color="#F0F0F0" roughness={0.1} />
          </Cylinder>
          <Cylinder args={[0.12, 0.12, 0.2]} position={[0, 0.9, 0]}>
            <meshStandardMaterial color={bushing.color} metalness={0.8} />
          </Cylinder>
        </group>
      ))}

      {/* Conservator tank */}
      <Cylinder args={[0.6, 0.6, 3]} position={[0, 5.5, 2.5]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <meshStandardMaterial color="#6B7280" metalness={0.5} />
      </Cylinder>

      {/* Buchholz relay */}
      <Sphere args={[0.3]} position={[0.5, 4.5, 2]}>
        <meshStandardMaterial color="#DC2626" metalness={0.6} />
      </Sphere>

      {/* Oil valves */}
      {[-2.8, 2.8].map((x, idx) => (
        <Cylinder key={idx} args={[0.15, 0.15, 0.5]} position={[x, 0.5, -2.2]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#B45309" metalness={0.7} />
        </Cylinder>
      ))}

      {/* Neutral grounding connection */}
      <Cylinder args={[0.08, 0.08, 1.5]} position={[3, 0.75, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Cylinder>
      <Sphere args={[0.12]} position={[3, 1.5, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Sphere>
    </group>
  )
}

// ========== CIRCUIT BREAKER (SF6) ==========
function CircuitBreaker({ position, phase, onAssetClick }: any) {
  const phaseColors: any = { R: '#EF4444', Y: '#FBBF24', B: '#3B82F6' }
  
  return (
    <group position={position}>
      {/* SF6 tank */}
      <Cylinder args={[0.5, 0.5, 3]} castShadow>
        <meshStandardMaterial color="#4B5563" metalness={0.6} />
      </Cylinder>

      {/* Operating mechanism box */}
      <Box args={[0.8, 0.6, 0.6]} position={[0, -2, 0]} castShadow>
        <meshStandardMaterial color="#374151" />
      </Box>

      {/* Terminal connectors */}
      <Sphere args={[0.2]} position={[0, 1.8, 0]}>
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.8} />
      </Sphere>
      <Sphere args={[0.2]} position={[0, -1.8, 0]}>
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.8} />
      </Sphere>

      {/* Support insulator */}
      <Cylinder args={[0.3, 0.35, 1.5]} position={[0, -3.5, 0]}>
        <meshStandardMaterial color="#F0F0F0" roughness={0.2} />
      </Cylinder>
    </group>
  )
}

// ========== ISOLATOR (DISCONNECT SWITCH) ==========
function Isolator({ position, phase, onAssetClick }: any) {
  const phaseColors: any = { R: '#EF4444', Y: '#FBBF24', B: '#3B82F6' }
  
  return (
    <group position={position}>
      {/* Support insulators */}
      <Cylinder args={[0.25, 0.3, 2]} position={[-1.5, 1, 0]} castShadow>
        <meshStandardMaterial color="#FFFFFF" roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.25, 0.3, 2]} position={[1.5, 1, 0]} castShadow>
        <meshStandardMaterial color="#FFFFFF" roughness={0.2} />
      </Cylinder>

      {/* Rotating arm (blade) */}
      <Box args={[3, 0.15, 0.15]} position={[0, 2.5, 0]} castShadow>
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.9} />
      </Box>

      {/* Terminal clamps */}
      <Sphere args={[0.18]} position={[-1.5, 2.5, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Sphere>
      <Sphere args={[0.18]} position={[1.5, 2.5, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Sphere>

      {/* Operating rod */}
      <Cylinder args={[0.05, 0.05, 2]} position={[0, 1.5, 0.5]}>
        <meshStandardMaterial color="#6B7280" metalness={0.7} />
      </Cylinder>
    </group>
  )
}

// ========== CURRENT TRANSFORMER (CT) ==========
function CurrentTransformer({ position, phase, onAssetClick }: any) {
  const phaseColors: any = { R: '#EF4444', Y: '#FBBF24', B: '#3B82F6' }
  
  return (
    <group position={position}>
      {/* Porcelain/polymer body */}
      <Cylinder args={[0.35, 0.35, 2.5]} castShadow>
        <meshStandardMaterial color="#E5E7EB" roughness={0.2} />
      </Cylinder>

      {/* Top terminal */}
      <Sphere args={[0.15]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.9} />
      </Sphere>

      {/* Bottom terminal */}
      <Sphere args={[0.15]} position={[0, -1.5, 0]}>
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.9} />
      </Sphere>

      {/* Terminal box (secondary connections) */}
      <Box args={[0.4, 0.3, 0.3]} position={[0.5, 0, 0]} castShadow>
        <meshStandardMaterial color="#374151" />
      </Box>

      {/* Support base */}
      <Cylinder args={[0.4, 0.45, 0.5]} position={[0, -2, 0]}>
        <meshStandardMaterial color="#9CA3AF" metalness={0.5} />
      </Cylinder>
    </group>
  )
}

// ========== POTENTIAL TRANSFORMER (CVT) ==========
function PotentialTransformer({ position, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Capacitive stack */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Cylinder key={i} args={[0.25, 0.25, 0.3]} position={[0, i * 0.4 + 0.5, 0]}>
          <meshStandardMaterial color="#F3F4F6" roughness={0.2} />
        </Cylinder>
      ))}

      {/* Top terminal */}
      <Sphere args={[0.18]} position={[0, 3, 0]}>
        <meshStandardMaterial color="#FBBF24" metalness={0.9} />
      </Sphere>

      {/* Junction box */}
      <Box args={[0.6, 0.5, 0.4]} position={[0.6, 1, 0]} castShadow>
        <meshStandardMaterial color="#1F2937" />
      </Box>

      {/* Fuse */}
      <Cylinder args={[0.08, 0.08, 0.4]} position={[0, 3.5, 0]}>
        <meshStandardMaterial color="#DC2626" metalness={0.6} />
      </Cylinder>

      {/* Support structure */}
      <Box args={[0.3, 0.5, 0.3]} position={[0, -0.3, 0]}>
        <meshStandardMaterial color="#6B7280" metalness={0.5} />
      </Box>
    </group>
  )
}

// ========== LIGHTNING ARRESTER ==========
function LightningArrester({ position, phase, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Zinc oxide column */}
      <Cylinder args={[0.2, 0.2, 2]} castShadow>
        <meshStandardMaterial color="#94A3B8" metalness={0.4} />
      </Cylinder>

      {/* Top terminal */}
      <Cone args={[0.25, 0.4]} position={[0, 1.3, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Cone>

      {/* Base insulator */}
      <Cylinder args={[0.25, 0.3, 0.5]} position={[0, -1.3, 0]}>
        <meshStandardMaterial color="#F0F0F0" roughness={0.2} />
      </Cylinder>

      {/* Grounding connection */}
      <Cylinder args={[0.05, 0.05, 0.8]} position={[0, -1.8, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Cylinder>
      <Sphere args={[0.08]} position={[0, -2.2, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Sphere>
    </group>
  )
}

// ========== BUSBAR SYSTEM ==========
function BusbarSystem({ position, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Double main bus configuration */}
      {/* Bus A */}
      <Cylinder args={[0.15, 0.15, 40]} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.1} />
      </Cylinder>

      {/* Bus B */}
      <Cylinder args={[0.15, 0.15, 40]} position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.1} />
      </Cylinder>

      {/* Support structures at intervals */}
      {Array.from({ length: 9 }).map((_, i) => (
        <group key={i} position={[-20 + i * 5, -0.75, 0]}>
          {/* Post insulator */}
          <Cylinder args={[0.2, 0.25, 1]} castShadow>
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} />
          </Cylinder>
          
          {/* Support clamp for Bus A */}
          <Box args={[0.3, 0.2, 0.3]} position={[0, 0.75, 0]}>
            <meshStandardMaterial color="#6B7280" metalness={0.7} />
          </Box>
          
          {/* Support clamp for Bus B */}
          <Box args={[0.3, 0.2, 0.3]} position={[0, 2.25, 0]}>
            <meshStandardMaterial color="#6B7280" metalness={0.7} />
          </Box>
        </group>
      ))}

      {/* Bus coupler section */}
      <Box args={[0.4, 0.2, 0.2]} position={[0, 0.75, -2]} castShadow>
        <meshStandardMaterial color="#3B82F6" metalness={0.8} />
      </Box>

      {/* Earthing switches */}
      {[-10, 0, 10].map((x, idx) => (
        <group key={idx} position={[x, -1.2, 0]}>
          <Cylinder args={[0.08, 0.08, 0.8]} rotation={[0, 0, Math.PI / 4]}>
            <meshStandardMaterial color="#EAB308" metalness={0.8} />
          </Cylinder>
        </group>
      ))}
    </group>
  )
}

// ========== CONTROL HOUSE ==========
function ControlHouse({ position, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Main building */}
      <Box args={[8, 4, 6]} position={[0, 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3F3F46" />
      </Box>

      {/* Roof */}
      <Box args={[8.5, 0.3, 6.5]} position={[0, 4.15, 0]} castShadow>
        <meshStandardMaterial color="#27272A" />
      </Box>

      {/* Door */}
      <Box args={[1.2, 2, 0.2]} position={[-2, 1, 3.1]}>
        <meshStandardMaterial color="#1E40AF" />
      </Box>

      {/* Windows */}
      {[-1, 1].map((x, idx) => (
        <Box key={idx} args={[1, 1, 0.1]} position={[x * 2, 2.5, 3.05]}>
          <meshStandardMaterial color="#60A5FA" transparent opacity={0.3} />
        </Box>
      ))}

      {/* HVAC unit */}
      <Box args={[1.5, 0.8, 1.2]} position={[3, 2, 3.5]} castShadow>
        <meshStandardMaterial color="#6B7280" metalness={0.6} />
      </Box>

      {/* Conduit entries */}
      {[-3, -2, -1].map((z, idx) => (
        <Cylinder key={idx} args={[0.1, 0.1, 1]} position={[4, 0.5, z]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#27272A" />
        </Cylinder>
      ))}

      {/* Cable trench leading to building */}
      <Box args={[0.8, 0.3, 8]} position={[4.5, 0.15, -2]}>
        <meshStandardMaterial color="#52525B" />
      </Box>
    </group>
  )
}

// ========== SCADA PANEL ==========
function SCADAPanel({ position, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Outdoor kiosk */}
      <Box args={[1.5, 2.5, 1]} position={[0, 1.25, 0]} castShadow>
        <meshStandardMaterial color="#374151" metalness={0.5} />
      </Box>

      {/* Display panel */}
      <Box args={[1, 1, 0.1]} position={[0, 1.8, 0.55]}>
        <meshStandardMaterial color="#1E3A8A" emissive="#1E40AF" emissiveIntensity={0.5} />
      </Box>

      {/* Control buttons */}
      {[-0.3, 0, 0.3].map((x, idx) => (
        <Cylinder key={idx} args={[0.08, 0.08, 0.05]} position={[x, 1, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#10B981" />
        </Cylinder>
      ))}

      {/* Support post */}
      <Cylinder args={[0.15, 0.15, 1.2]} position={[0, 0.6, 0]}>
        <meshStandardMaterial color="#52525B" metalness={0.6} />
      </Cylinder>

      {/* Cable connection */}
      <Cylinder args={[0.05, 0.05, 0.5]} position={[0, 0, 0.5]}>
        <meshStandardMaterial color="#1F2937" />
      </Cylinder>
    </group>
  )
}

// ========== LIGHTNING MAST ==========
function LightningMast({ position, mastNumber, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Main steel mast */}
      <Cylinder args={[0.2, 0.25, 20]} castShadow>
        <meshStandardMaterial color="#71717A" metalness={0.8} />
      </Cylinder>

      {/* Air terminal (lightning rod) */}
      <Cone args={[0.15, 1]} position={[0, 10.5, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Cone>

      {/* Down conductor */}
      <Cylinder args={[0.05, 0.05, 20]} position={[0.25, 0, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Cylinder>

      {/* Base plate */}
      <Cylinder args={[0.8, 0.8, 0.2]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#52525B" metalness={0.6} />
      </Cylinder>

      {/* Grounding connection point */}
      <Sphere args={[0.15]} position={[0, -0.2, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Sphere>
    </group>
  )
}

// ========== GROUND BAR ==========
function GroundBar({ position, barNumber, onAssetClick }: any) {
  return (
    <group position={position}>
      {/* Ground bar plate */}
      <Box args={[1.5, 0.05, 0.8]} castShadow>
        <meshStandardMaterial color="#B87333" metalness={0.9} roughness={0.2} />
      </Box>

      {/* Mounting bolts */}
      {[[-0.6, 0.3], [0.6, 0.3], [-0.6, -0.3], [0.6, -0.3]].map(([x, z], idx) => (
        <Cylinder key={idx} args={[0.05, 0.05, 0.15]} position={[x, 0.05, z]}>
          <meshStandardMaterial color="#A0AEC0" metalness={0.8} />
        </Cylinder>
      ))}

      {/* Connection lugs */}
      {[-0.5, 0, 0.5].map((x, idx) => (
        <Box key={idx} args={[0.1, 0.15, 0.1]} position={[x, 0.08, 0]}>
          <meshStandardMaterial color="#B87333" metalness={0.9} />
        </Box>
      ))}

      {/* Ground rod connection */}
      <Cylinder args={[0.03, 0.03, 0.5]} position={[0, -0.25, 0]}>
        <meshStandardMaterial color="#B87333" metalness={0.9} />
      </Cylinder>
    </group>
  )
}