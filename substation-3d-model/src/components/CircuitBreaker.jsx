import { useRef } from 'react'
import { useBox } from '@react-three/cannon'

export default function CircuitBreaker({ position = [0, 0, 0], onClick }) {
  const [ref] = useBox(() => ({
    mass: 0,
    position,
    args: [2, 3, 2],
    userData: { name: 'SF6 Circuit Breaker' }
  }))

  return (
    <group ref={ref} onClick={onClick}>
      {/* Main Tank */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[1, 1, 3, 16]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Support Insulators */}
      <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.2, 0.2, 2, 8]} />
        <meshStandardMaterial color="#ecf0f1" />
      </mesh>
      
      {/* Terminal Connections */}
      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[0.5, 0.5, 1.5]} />
        <meshStandardMaterial color="#bdc3c7" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Operating Mechanism Box */}
      <mesh position={[0, 0.5, -1.2]}>
        <boxGeometry args={[1.2, 1, 0.8]} />
        <meshStandardMaterial color="#7f8c8d" />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.5, 0.2, 2.5]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}
