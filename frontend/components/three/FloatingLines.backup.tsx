'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FloatingLinesProps {
  count?: number
  color?: string
  speed?: number
}

export default function FloatingLines({ 
  count = 100, 
  color = '#00D4FF',
  speed = 0.5 
}: FloatingLinesProps) {
  const linesRef = useRef<THREE.Group>(null)
  
  // Generate random lines representing energy transmission paths
  const lines = useMemo(() => {
    const tempLines = []
    const lineColor = new THREE.Color(color)
    
    for (let i = 0; i < count; i++) {
      // Random start position
      const startX = (Math.random() - 0.5) * 100
      const startY = (Math.random() - 0.5) * 50 - 25
      const startZ = (Math.random() - 0.5) * 100
      
      // Random end position (generally upward for energy flow)
      const endX = startX + (Math.random() - 0.5) * 20
      const endY = startY + Math.random() * 30 + 20
      const endZ = startZ + (Math.random() - 0.5) * 20
      
      // Create line geometry
      const points = [
        new THREE.Vector3(startX, startY, startZ),
        new THREE.Vector3(endX, endY, endZ)
      ]
      
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      
      // Create material with transparency
      const material = new THREE.LineBasicMaterial({
        color: lineColor,
        transparent: true,
        opacity: Math.random() * 0.5 + 0.3,
        linewidth: 1,
      })
      
      tempLines.push({
        geometry,
        material,
        speed: Math.random() * speed + 0.1,
        phase: Math.random() * Math.PI * 2,
      })
    }
    
    return tempLines
  }, [count, color, speed])
  
  // Animate lines
  useFrame((state) => {
    if (!linesRef.current) return
    
    linesRef.current.children.forEach((line, i) => {
      const lineData = lines[i]
      
      // Pulsing opacity
      const pulseFactor = Math.sin(state.clock.elapsedTime * lineData.speed + lineData.phase)
      if (line instanceof THREE.Line) {
        line.material.opacity = 0.3 + pulseFactor * 0.3
      }
      
      // Slow rotation
      line.rotation.y += 0.0002 * lineData.speed
    })
    
    // Rotate entire group slowly
    linesRef.current.rotation.y += 0.0001
  })
  
  return (
    <group ref={linesRef}>
      {lines.map((lineData, i) => (
        <line key={i} geometry={lineData.geometry} material={lineData.material} />
      ))}
    </group>
  )
}
