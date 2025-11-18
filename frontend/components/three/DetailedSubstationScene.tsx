'use client'

import * as THREE from 'three'
import React, { useMemo } from 'react'

interface AssetMetadata {
  type: string
  rating?: string
  voltage?: string
  manufacturer?: string
  phase?: string
  groundingPoint?: string
  status?: string
}

interface DetailedSubstationSceneProps {
  onAssetClick?: (name: string, metadata: AssetMetadata) => void
}

export default function DetailedSubstationScene({ onAssetClick }: DetailedSubstationSceneProps) {
  return (
    <group>
      {/* Base crushed rock surface */}
      <CrushedRockBase />
      
      {/* Ground grid system - exactly like diagram */}
      <GroundGrid onAssetClick={onAssetClick} />
      
      {/* Perimeter fence - exact layout */}
      <PerimeterFence onAssetClick={onAssetClick} />
      
      {/* Control building */}
      <ControlHouse onAssetClick={onAssetClick} />
      
      {/* SCADA control panel */}
      <SCADAPanel onAssetClick={onAssetClick} />
      
      {/* Transmission towers with lattice structure */}
      <TransmissionTower position={[-45, 0, -30]} name="Tower-1" onAssetClick={onAssetClick} />
      <TransmissionTower position={[45, 0, -30]} name="Tower-2" onAssetClick={onAssetClick} />
      
      {/* Line gantries with detailed insulators */}
      <LineGantries onAssetClick={onAssetClick} />
      
      {/* Complete busbar section */}
      <BusbarSection onAssetClick={onAssetClick} />
      
      {/* Power transformer unit with full details */}
      <TransformerUnit onAssetClick={onAssetClick} />
      
      {/* Circuit breakers for each phase */}
      <CircuitBreaker position={[-8, 0, -8]} phase="R" name="CB-R" onAssetClick={onAssetClick} />
      <CircuitBreaker position={[0, 0, -8]} phase="Y" name="CB-Y" onAssetClick={onAssetClick} />
      <CircuitBreaker position={[8, 0, -8]} phase="B" name="CB-B" onAssetClick={onAssetClick} />
      
      {/* Isolators for each phase */}
      <Isolator position={[-8, 0, -15]} phase="R" name="ISO-R" onAssetClick={onAssetClick} />
      <Isolator position={[0, 0, -15]} phase="Y" name="ISO-Y" onAssetClick={onAssetClick} />
      <Isolator position={[8, 0, -15]} phase="B" name="ISO-B" onAssetClick={onAssetClick} />
      
      {/* Current transformers */}
      <CurrentTransformer position={[-8, 0, -22]} phase="R" name="CT-R" onAssetClick={onAssetClick} />
      <CurrentTransformer position={[0, 0, -22]} phase="Y" name="CT-Y" onAssetClick={onAssetClick} />
      <CurrentTransformer position={[8, 0, -22]} phase="B" name="CT-B" onAssetClick={onAssetClick} />
      
      {/* Lightning arresters */}
      <LightningArrester position={[-8, 0, 0]} phase="R" name="LA-R" onAssetClick={onAssetClick} />
      <LightningArrester position={[0, 0, 0]} phase="Y" name="LA-Y" onAssetClick={onAssetClick} />
      <LightningArrester position={[8, 0, 0]} phase="B" name="LA-B" onAssetClick={onAssetClick} />
      
      {/* Lightning protection masts at corners */}
      <LightningProtectionMasts onAssetClick={onAssetClick} />
    </group>
  )
}

// ==================== CRUSHED ROCK BASE - EXACTLY LIKE IMAGE ====================
function CrushedRockBase() {
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
      <planeGeometry args={[120, 100]} />
      <meshStandardMaterial
        color={"#bfbfbf"}
        roughness={0.95}
        metalness={0.02}
      />
    </mesh>
  )
}

// ==================== GROUND GRID - COPPER MESH GROUNDING ====================
function GroundGrid({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = () => {
    onAssetClick?.('Ground-Grid-System', {
      type: 'Grounding Grid',
      rating: 'Copper mesh 70mm² - 4m spacing',
      groundingPoint: 'Main earthing grid',
      voltage: 'Ground potential',
      manufacturer: 'PGCIL Standard',
      status: 'Active - Connected to all equipment'
    })
  }

  const gridLines = useMemo(() => {
    const lines: JSX.Element[] = []
    const gridSize = 100
    const spacing = 4

    for (let i = -gridSize / 2; i <= gridSize / 2; i += spacing) {
      // X-direction lines
      lines.push(
        <line key={`line-x-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={new Float32Array([i, 0.01, -gridSize / 2, i, 0.01, gridSize / 2])}
              count={2}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#505050" />
        </line>
      )
      
      // Z-direction lines
      lines.push(
        <line key={`line-z-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={new Float32Array([-gridSize / 2, 0.01, i, gridSize / 2, 0.01, i])}
              count={2}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#505050" />
        </line>
      )
    }
    
    return lines
  }, [])

  // Main copper bus bars at key intersections
  const copperBars = useMemo(() => {
    const bars: JSX.Element[] = []
    const positions = [-40, -20, 0, 20, 40]
    
    positions.forEach((z) => {
      bars.push(
        <mesh key={`copper-h-${z}`} position={[0, 0.05, z]} onClick={handleClick}>
          <boxGeometry args={[100, 0.1, 0.15]} />
          <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
        </mesh>
      )
    })
    
    positions.forEach((x) => {
      bars.push(
        <mesh key={`copper-v-${x}`} position={[x, 0.05, 0]} onClick={handleClick}>
          <boxGeometry args={[0.15, 0.1, 100]} />
          <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
        </mesh>
      )
    })
    
    return bars
  }, [])

  return <group>{gridLines}{copperBars}</group>
}

// ==================== PERIMETER FENCE - EXACT LIKE DIAGRAM ====================
function PerimeterFence({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = (name: string) => {
    onAssetClick?.(name, {
      type: 'Security Fence Post',
      rating: '4m height steel post',
      groundingPoint: 'Connected to main ground grid',
      status: 'Secure'
    })
  }

  const fencePosts = useMemo(() => {
    const posts: JSX.Element[] = []
    const perimeterSize = 96
    const postSpacing = 6

    for (let i = -perimeterSize / 2; i <= perimeterSize / 2; i += postSpacing) {
      // North fence
      posts.push(<FencePost key={`north-${i}`} position={[i, 2, perimeterSize / 2]} onClick={() => handleClick(`Fence-N-${i}`)} />)
      // South fence
      posts.push(<FencePost key={`south-${i}`} position={[i, 2, -perimeterSize / 2]} onClick={() => handleClick(`Fence-S-${i}`)} />)
    }

    for (let i = -perimeterSize / 2 + postSpacing; i < perimeterSize / 2; i += postSpacing) {
      // East fence
      posts.push(<FencePost key={`east-${i}`} position={[perimeterSize / 2, 2, i]} onClick={() => handleClick(`Fence-E-${i}`)} />)
      // West fence
      posts.push(<FencePost key={`west-${i}`} position={[-perimeterSize / 2, 2, i]} onClick={() => handleClick(`Fence-W-${i}`)} />)
    }

    return posts
  }, [])

  return <group>{fencePosts}</group>
}

function FencePost({ position, onClick }: any) {
  return (
    <group position={position} onClick={onClick}>
      <mesh castShadow>
        <boxGeometry args={[0.2, 4, 0.2]} />
        <meshStandardMaterial color="#505050" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Ground connection rod */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
        <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  )
}

// ==================== CONTROL HOUSE ====================
function ControlHouse({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = () => {
    onAssetClick?.('Control-House', {
      type: 'Control Building',
      rating: '10m x 8m x 5m structure',
      manufacturer: 'On-site construction',
      status: 'Operational - 24/7 monitoring'
    })
  }

  return (
    <group position={[-35, 2.5, 28]} onClick={handleClick}>
      {/* Main building */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[10, 5, 8]} />
        <meshStandardMaterial color="#d4d4d4" roughness={0.7} metalness={0.1} />
      </mesh>
      
      {/* Roof */}
      <mesh position={[0, 2.7, 0]} castShadow>
        <boxGeometry args={[10.5, 0.4, 8.5]} />
        <meshStandardMaterial color="#606060" roughness={0.5} metalness={0.3} />
      </mesh>
      
      {/* Door */}
      <mesh position={[0, -1, 4.05]}>
        <boxGeometry args={[1.2, 2.5, 0.1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.6} />
      </mesh>
      
      {/* Windows */}
      <mesh position={[-3, 0.5, 4.05]}>
        <boxGeometry args={[1.5, 1.2, 0.08]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.7} roughness={0.1} metalness={0.1} />
      </mesh>
      <mesh position={[3, 0.5, 4.05]}>
        <boxGeometry args={[1.5, 1.2, 0.08]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.7} roughness={0.1} metalness={0.1} />
      </mesh>
    </group>
  )
}

// ==================== SCADA PANEL ====================
function SCADAPanel({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = () => {
    onAssetClick?.('SCADA-Control-Panel', {
      type: 'SCADA HMI Panel',
      rating: 'Outdoor weatherproof kiosk',
      manufacturer: 'Siemens / ABB',
      voltage: '230V AC supply',
      status: 'Online - Real-time monitoring active'
    })
  }

  return (
    <group position={[-28, 1.3, 32]} onClick={handleClick}>
      {/* Panel cabinet */}
      <mesh castShadow>
        <boxGeometry args={[2, 2.6, 1]} />
        <meshStandardMaterial color="#8fbc8f" roughness={0.4} metalness={0.2} />
      </mesh>
      
      {/* Display screen */}
      <mesh position={[0, 0.3, 0.52]}>
        <boxGeometry args={[1.6, 1.2, 0.05]} />
        <meshStandardMaterial 
          color="#1a1a2e" 
          emissive="#00ff88" 
          emissiveIntensity={0.3}
          roughness={0.2}
        />
      </mesh>
      
      {/* Control buttons */}
      {[-0.6, -0.2, 0.2, 0.6].map((x, idx) => (
        <mesh key={idx} position={[x, -0.8, 0.52]}>
          <cylinderGeometry args={[0.08, 0.08, 0.1, 16]} />
          <meshStandardMaterial 
            color={idx === 0 ? '#ff0000' : idx === 1 ? '#00ff00' : '#0088ff'}
            emissive={idx === 0 ? '#ff0000' : idx === 1 ? '#00ff00' : '#0088ff'}
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
      
      {/* Support post */}
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 1, 12]} />
        <meshStandardMaterial color="#404040" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}

// ==================== TRANSMISSION TOWER - DETAILED LATTICE ====================
function TransmissionTower({ position, name, onAssetClick }: any) {
  const handleClick = () => {
    onAssetClick?.(name, {
      type: 'Transmission Tower',
      voltage: '400 kV',
      rating: 'Lattice steel structure - 28m height',
      manufacturer: 'PGCIL Standard Design',
      status: 'Operational - 3-phase transmission'
    })
  }

  return (
    <group position={position} onClick={handleClick}>
      {/* Main lattice tower body - tapered square pyramid */}
      <mesh castShadow position={[0, 14, 0]}>
        <cylinderGeometry args={[1, 3.5, 28, 4]} />
        <meshStandardMaterial 
          color="#606060" 
          metalness={0.8} 
          roughness={0.25}
        />
      </mesh>

      {/* Horizontal cross bracing at multiple levels */}
      {[6, 12, 18, 24].map((height) => (
        <group key={`brace-${height}`} position={[0, height, 0]}>
          <mesh>
            <boxGeometry args={[4.5 - height * 0.12, 0.18, 0.18]} />
            <meshStandardMaterial color="#555" metalness={0.75} roughness={0.3} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[4.5 - height * 0.12, 0.18, 0.18]} />
            <meshStandardMaterial color="#555" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Three cross arms for 3-phase system at different heights */}
      {[22, 24, 26].map((height, armIdx) => (
        <group key={`arm-${armIdx}`} position={[0, height, 0]}>
          {/* Main horizontal cross arm beam */}
          <mesh castShadow>
            <boxGeometry args={[12, 0.4, 0.4]} />
            <meshStandardMaterial color="#707070" metalness={0.75} roughness={0.25} />
          </mesh>

          {/* Diagonal support braces */}
          <mesh position={[-4, -1.2, 0]} rotation={[0, 0, Math.PI / 5]}>
            <boxGeometry args={[0.22, 3, 0.22]} />
            <meshStandardMaterial color="#606060" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[4, -1.2, 0]} rotation={[0, 0, -Math.PI / 5]}>
            <boxGeometry args={[0.22, 3, 0.22]} />
            <meshStandardMaterial color="#606060" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Insulator strings for 3 phases */}
          {[-5, 0, 5].map((xOffset, phaseIdx) => {
            const phaseColor = phaseIdx === 0 ? '#CC0000' : phaseIdx === 1 ? '#CCCC00' : '#0000CC'
            
            return (
              <group key={`phase-${phaseIdx}`} position={[xOffset, -0.6, 0]}>
                {/* Suspension clamp */}
                <mesh>
                  <boxGeometry args={[0.35, 0.25, 0.25]} />
                  <meshStandardMaterial color="#888" metalness={0.6} roughness={0.4} />
                </mesh>

                {/* Insulator disc stack - 16 discs */}
                {Array.from({ length: 16 }).map((_, discIdx) => (
                  <mesh key={`disc-${discIdx}`} position={[0, -0.32 * discIdx - 0.35, 0]}>
                    <cylinderGeometry args={[0.18, 0.22, 0.28, 20]} />
                    <meshStandardMaterial 
                      color="#f5f5f5" 
                      roughness={0.12}
                      metalness={0.05}
                    />
                  </mesh>
                ))}
                
                {/* Phase conductor */}
                <mesh position={[0, -5.8, 0]}>
                  <cylinderGeometry args={[0.12, 0.12, 0.6, 20]} />
                  <meshStandardMaterial 
                    color={phaseColor} 
                    metalness={0.9} 
                    roughness={0.1}
                    emissive={phaseColor}
                    emissiveIntensity={0.12}
                  />
                </mesh>
              </group>
            )
          })}
        </group>
      ))}

      {/* Tower peak with lightning rod */}
      <mesh position={[0, 29, 0]} castShadow>
        <coneGeometry args={[0.7, 3, 4]} />
        <meshStandardMaterial color="#404040" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Lightning air terminal rod */}
      <mesh position={[0, 30.5, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 2, 12]} />
        <meshStandardMaterial color="#999" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

// ==================== LINE GANTRIES ====================
function LineGantries({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = (name: string) => {
    onAssetClick?.(name, {
      type: 'Line Gantry Structure',
      voltage: '400 kV',
      rating: 'Suspension gantry with twin post insulators',
      manufacturer: 'L&T Power',
      status: 'Operational'
    })
  }

  return (
    <group>
      <LineGantry position={[-25, 0, 3]} name="Line-Gantry-1" onClick={handleClick} />
      <LineGantry position={[25, 0, 3]} name="Line-Gantry-2" onClick={handleClick} />
    </group>
  )
}

function LineGantry({ position, name, onClick }: any) {
  return (
    <group position={position} onClick={() => onClick(name)}>
      {/* Support pillars */}
      <mesh position={[-8, 8, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.65, 16, 20]} />
        <meshStandardMaterial color="#606060" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[8, 8, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.65, 16, 20]} />
        <meshStandardMaterial color="#606060" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Base plates */}
      <mesh position={[-8, 0.35, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.7, 8]} />
        <meshStandardMaterial color="#444" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[8, 0.35, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.7, 8]} />
        <meshStandardMaterial color="#444" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Cross bracing */}
      <mesh position={[0, 8, 0]} rotation={[0, 0, Math.PI / 10]}>
        <boxGeometry args={[17, 0.28, 0.28]} />
        <meshStandardMaterial color="#555" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 8, 0]} rotation={[0, 0, -Math.PI / 10]}>
        <boxGeometry args={[17, 0.28, 0.28]} />
        <meshStandardMaterial color="#555" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Main horizontal beam */}
      <mesh position={[0, 16, 0]} castShadow>
        <boxGeometry args={[18, 0.7, 0.7]} />
        <meshStandardMaterial color="#707070" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Insulator hangers for 3 phases */}
      {[-6, 0, 6].map((xOffset, phaseIdx) => {
        const phaseColor = phaseIdx === 0 ? '#CC0000' : phaseIdx === 1 ? '#CCCC00' : '#0000CC'
        
        return (
          <group key={`phase-${phaseIdx}`} position={[xOffset, 15.5, 0]}>
            {/* Suspension bracket */}
            <mesh>
              <boxGeometry args={[0.4, 0.3, 0.25]} />
              <meshStandardMaterial color="#777" metalness={0.6} roughness={0.4} />
            </mesh>

            {/* Insulator discs */}
            {Array.from({ length: 14 }).map((_, discIdx) => (
              <mesh key={`disc-${discIdx}`} position={[0, -0.33 * discIdx - 0.4, 0]}>
                <cylinderGeometry args={[0.16, 0.19, 0.28, 18]} />
                <meshStandardMaterial 
                  color="#f0f0f0" 
                  roughness={0.1}
                  metalness={0.05}
                />
              </mesh>
            ))}
            
            {/* Conductor */}
            <mesh position={[0, -5.2, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.5, 18]} />
              <meshStandardMaterial 
                color={phaseColor} 
                metalness={0.9} 
                roughness={0.1}
                emissive={phaseColor}
                emissiveIntensity={0.1}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// ==================== BUSBAR SECTION ====================
function BusbarSection({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = (name: string) => {
    onAssetClick?.(name, {
      type: 'Busbar System',
      voltage: '400 kV',
      rating: 'Aluminum ACSR conductor - Double main bus',
      manufacturer: 'PGCIL Standard',
      status: 'Energized'
    })
  }

  return (
    <group>
      {/* Three parallel busbars representing R-Y-B phases */}
      {[-4, 0, 4].map((zOffset, idx) => (
        <mesh 
          key={`busbar-${idx}`} 
          position={[0, 9, zOffset]} 
          rotation={[0, 0, Math.PI / 2]}
          onClick={() => handleClick(`Busbar-Phase-${idx === 0 ? 'R' : idx === 1 ? 'Y' : 'B'}`)}
        >
          <cylinderGeometry args={[0.28, 0.28, 70, 32]} />
          <meshStandardMaterial 
            color="#d0d0d0" 
            metalness={0.75} 
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Support structures with post insulators */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const xPos = -32 + idx * 6
        
        return (
          <group key={`support-${idx}`} position={[xPos, 4.5, 0]}>
            {/* Steel support column */}
            <mesh castShadow>
              <cylinderGeometry args={[0.35, 0.42, 9, 18]} />
              <meshStandardMaterial color="#505050" metalness={0.7} roughness={0.3} />
            </mesh>

            {/* Base plate */}
            <mesh position={[0, -4.5, 0]}>
              <cylinderGeometry args={[0.65, 0.65, 0.45, 8]} />
              <meshStandardMaterial color="#404040" metalness={0.6} roughness={0.4} />
            </mesh>

            {/* Post insulators for each phase */}
            {[-4, 0, 4].map((zOffset, phaseIdx) => (
              <group key={`insulator-${phaseIdx}`} position={[0, 5.5, zOffset]}>
                <mesh>
                  <cylinderGeometry args={[0.22, 0.26, 2.5, 18]} />
                  <meshStandardMaterial 
                    color="#f5f5f5" 
                    roughness={0.12}
                    metalness={0.05}
                  />
                </mesh>
                {/* Insulator cap */}
                <mesh position={[0, 1.4, 0]}>
                  <cylinderGeometry args={[0.28, 0.2, 0.3, 18]} />
                  <meshStandardMaterial color="#888" metalness={0.6} roughness={0.3} />
                </mesh>
              </group>
            ))}

            {/* Grounding connection */}
            <mesh position={[0, -4.2, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.8, 10]} />
              <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// ==================== TRANSFORMER UNIT - FULL DETAIL ====================
function TransformerUnit({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = () => {
    onAssetClick?.('Power-Transformer-400-220', {
      type: 'Power Transformer',
      voltage: '400/220 kV',
      rating: '315 MVA - YNyn0 connection',
      manufacturer: 'ABB / Siemens / BHEL',
      status: 'In Service - Normal Loading'
    })
  }

  return (
    <group position={[0, 1.8, 16]} onClick={handleClick}>
      {/* Main transformer tank */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[7, 4, 4.5]} />
        <meshStandardMaterial color="#7a7a7a" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Radiator banks - 8 units */}
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((xOffset) => (
        <mesh key={`radiator-${xOffset}`} position={[xOffset * 0.95, 0, 2.6]} castShadow>
          <boxGeometry args={[0.7, 3.5, 0.4]} />
          <meshStandardMaterial color="#606060" roughness={0.5} metalness={0.5} />
        </mesh>
      ))}

      {/* HV bushings (400 kV) - 3 phases R-Y-B */}
      {[-2, 0, 2].map((xOffset, idx) => {
        const phaseColor = idx === 0 ? '#cc0000' : idx === 1 ? '#cccc00' : '#0000cc'
        return (
          <group key={`hv-bushing-${idx}`} position={[xOffset, 2.5, -0.8]}>
            {/* Porcelain insulator */}
            <mesh>
              <cylinderGeometry args={[0.32, 0.38, 3, 20]} />
              <meshStandardMaterial color="#f8f8f8" roughness={0.1} metalness={0.05} />
            </mesh>
            {/* Top terminal */}
            <mesh position={[0, 1.8, 0]}>
              <cylinderGeometry args={[0.25, 0.25, 0.4, 16]} />
              <meshStandardMaterial color={phaseColor} metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        )
      })}

      {/* LV bushings (220 kV) - 3 phases */}
      {[-1.5, 0, 1.5].map((xOffset, idx) => {
        const phaseColor = idx === 0 ? '#cc0000' : idx === 1 ? '#cccc00' : '#0000cc'
        return (
          <group key={`lv-bushing-${idx}`} position={[xOffset, 2.5, 1.2]}>
            {/* Porcelain insulator */}
            <mesh>
              <cylinderGeometry args={[0.26, 0.3, 2.2, 18]} />
              <meshStandardMaterial color="#f8f8f8" roughness={0.1} metalness={0.05} />
            </mesh>
            {/* Top terminal */}
            <mesh position={[0, 1.3, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
              <meshStandardMaterial color={phaseColor} metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        )
      })}

      {/* Conservator tank */}
      <mesh position={[-4, 2.8, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 2.5, 20]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#666" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Buchholz relay */}
      <mesh position={[-2.5, 2.5, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.5]} />
        <meshStandardMaterial color="#555" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Oil drain valves */}
      <mesh position={[0, -1.8, 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.4, 12]} />
        <meshStandardMaterial color="#8b4513" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Neutral grounding connection */}
      <mesh position={[-3, -1.8, -1.5]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 10]} />
        <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  )
}

// ==================== CIRCUIT BREAKER ====================
function CircuitBreaker({ position, phase, name, onAssetClick }: any) {
  const phaseColors: Record<string, string> = { R: '#cc0000', Y: '#cccc00', B: '#0000cc' }
  
  const handleClick = () => {
    onAssetClick?.(name, {
      type: 'Circuit Breaker (SF6)',
      voltage: '400 kV',
      phase: phase,
      rating: '63 kA breaking capacity',
      manufacturer: 'ABB / Siemens',
      status: 'Closed - In Service'
    })
  }

  return (
    <group position={position} onClick={handleClick}>
      {/* SF6 gas tank */}
      <mesh castShadow>
        <cylinderGeometry args={[0.5, 0.5, 3.5, 20]} />
        <meshStandardMaterial color="#5a5a5a" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Operating mechanism box */}
      <mesh position={[0, -2.2, 0]} castShadow>
        <boxGeometry args={[1, 1.2, 0.8]} />
        <meshStandardMaterial color="#4a4a4a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Top terminal */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Bottom terminal */}
      <mesh position={[0, -3, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Grounding connection */}
      <mesh position={[0.6, -2.8, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 10]} />
        <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  )
}

// ==================== ISOLATOR ====================
function Isolator({ position, phase, name, onAssetClick }: any) {
  const phaseColors: Record<string, string> = { R: '#cc0000', Y: '#cccc00', B: '#0000cc' }
  
  const handleClick = () => {
    onAssetClick?.(name, {
      type: 'Isolator (Disconnector)',
      voltage: '400 kV',
      phase: phase,
      rating: 'Center-break type - 2000 A',
      manufacturer: 'Crompton Greaves / L&T',
      status: 'Closed position'
    })
  }

  return (
    <group position={position} onClick={handleClick}>
      {/* Support insulators */}
      <mesh position={[-1.5, 1.2, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 2.4, 16]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.1} metalness={0.05} />
      </mesh>
      <mesh position={[1.5, 1.2, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 2.4, 16]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.1} metalness={0.05} />
      </mesh>

      {/* Rotating blade (closed position) */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[3.2, 0.12, 0.12]} />
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Terminal clamps */}
      <mesh position={[-1.5, 2.5, 0]}>
        <boxGeometry args={[0.3, 0.25, 0.25]} />
        <meshStandardMaterial color="#666" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[1.5, 2.5, 0]}>
        <boxGeometry args={[0.3, 0.25, 0.25]} />
        <meshStandardMaterial color="#666" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Operating rod */}
      <mesh position={[1.5, 1, 0.8]} rotation={[Math.PI / 6, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.5, 12]} />
        <meshStandardMaterial color="#888" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}

// ==================== CURRENT TRANSFORMER ====================
function CurrentTransformer({ position, phase, name, onAssetClick }: any) {
  const phaseColors: Record<string, string> = { R: '#cc0000', Y: '#cccc00', B: '#0000cc' }
  
  const handleClick = () => {
    onAssetClick?.(name, {
      type: 'Current Transformer (CT)',
      voltage: '400 kV',
      phase: phase,
      rating: '2000/1 A ratio',
      manufacturer: 'Areva / ABB',
      status: 'In Service - Metering & Protection'
    })
  }

  return (
    <group position={position} onClick={handleClick}>
      {/* Porcelain body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.28, 0.32, 2.8, 20]} />
        <meshStandardMaterial color="#ffffff" roughness={0.08} metalness={0.03} />
      </mesh>

      {/* Top terminal */}
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.4, 16]} />
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Secondary terminal box */}
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[0.4, 0.6, 0.3]} />
        <meshStandardMaterial color="#555" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Base mounting plate */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 8]} />
        <meshStandardMaterial color="#444" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  )
}

// ==================== LIGHTNING ARRESTER ====================
function LightningArrester({ position, phase, name, onAssetClick }: any) {
  const phaseColors: Record<string, string> = { R: '#cc0000', Y: '#cccc00', B: '#0000cc' }
  
  const handleClick = () => {
    onAssetClick?.(name, {
      type: 'Lightning Arrester (Surge Arrester)',
      voltage: '400 kV',
      phase: phase,
      rating: 'Metal oxide (ZnO) - 10 kA discharge',
      manufacturer: 'ABB / Siemens',
      status: 'Active protection'
    })
  }

  return (
    <group position={position} onClick={handleClick}>
      {/* ZnO column stack */}
      <mesh castShadow>
        <cylinderGeometry args={[0.22, 0.24, 3.2, 18]} />
        <meshStandardMaterial color="#9e9e9e" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Cone top terminal */}
      <mesh position={[0, 1.8, 0]}>
        <coneGeometry args={[0.28, 0.4, 12]} />
        <meshStandardMaterial color={phaseColors[phase]} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Base insulator */}
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[0.26, 0.3, 0.4, 16]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.1} />
      </mesh>

      {/* Ground connection */}
      <mesh position={[0, -2.2, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.5, 10]} />
        <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  )
}

// ==================== LIGHTNING PROTECTION MASTS ====================
function LightningProtectionMasts({ onAssetClick }: { onAssetClick?: (name: string, metadata: AssetMetadata) => void }) {
  const handleClick = (name: string) => {
    onAssetClick?.(name, {
      type: 'Lightning Protection Mast',
      rating: '22m height steel mast with air terminal',
      groundingPoint: 'Dedicated ground electrode',
      status: 'Active protection'
    })
  }

  return (
    <group>
      <LightningMast position={[-45, 0, -45]} name="Lightning-Mast-NW" onClick={handleClick} />
      <LightningMast position={[45, 0, -45]} name="Lightning-Mast-NE" onClick={handleClick} />
      <LightningMast position={[-45, 0, 45]} name="Lightning-Mast-SW" onClick={handleClick} />
      <LightningMast position={[45, 0, 45]} name="Lightning-Mast-SE" onClick={handleClick} />
    </group>
  )
}

function LightningMast({ position, name, onClick }: any) {
  return (
    <group position={position} onClick={() => onClick(name)}>
      {/* Main steel mast - tapered */}
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.5, 22, 16]} />
        <meshStandardMaterial color="#404040" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Air terminal rod at top */}
      <mesh position={[0, 11.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.5, 12]} />
        <meshStandardMaterial color="#888" metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Cone tip */}
      <mesh position={[0, 12.8, 0]}>
        <coneGeometry args={[0.1, 0.4, 12]} />
        <meshStandardMaterial color="#999" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Base plate */}
      <mesh position={[0, -11, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.4, 8]} />
        <meshStandardMaterial color="#333" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Down conductor (grounding cable) */}
      <mesh position={[0.4, -5.5, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 11, 10]} />
        <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Ground rod connection */}
      <mesh position={[0, -11.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 10]} />
        <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.15} />
      </mesh>
    </group>
  )
}
