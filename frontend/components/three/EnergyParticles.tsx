'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface EnergyParticlesProps {
  count?: number
  color?: string
  speed?: number
}

export default function EnergyParticles({ 
  count = 500, 
  color = '#00FF88',
  speed = 1 
}: EnergyParticlesProps) {
  const particlesRef = useRef<THREE.Points>(null)
  
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      // Random positions in a sphere
      pos[i * 3] = (Math.random() - 0.5) * 50
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50
      
      // Random velocities
      vel[i * 3] = (Math.random() - 0.5) * 0.1
      vel[i * 3 + 1] = Math.random() * 0.2 + 0.1 // Upward bias
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.1
    }
    
    return [pos, vel]
  }, [count])
  
  useFrame(() => {
    if (!particlesRef.current) return
    
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
    
    for (let i = 0; i < count; i++) {
      // Update positions
      positions[i * 3] += velocities[i * 3] * speed
      positions[i * 3 + 1] += velocities[i * 3 + 1] * speed
      positions[i * 3 + 2] += velocities[i * 3 + 2] * speed
      
      // Wrap around
      if (positions[i * 3 + 1] > 30) {
        positions[i * 3 + 1] = -30
      }
      if (Math.abs(positions[i * 3]) > 30) {
        positions[i * 3] *= -1
      }
      if (Math.abs(positions[i * 3 + 2]) > 30) {
        positions[i * 3 + 2] *= -1
      }
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true
  })
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
