import { useRef } from 'react'
import { useBox } from '@react-three/cannon'

export default function ControlHouse({ position = [0, 0, 0], onClick }) {
  const [ref] = useBox(() => ({
    mass: 0,
    position,
    args: [10, 4, 8],
    userData: { name: 'Control House' }
  }))

  return (
    <group ref={ref} onClick={onClick}>
      {/* Main Building */}
      <mesh castShadow>
        <boxGeometry args={[10, 4, 8]} />
        <meshStandardMaterial color="#bdc3c7" />
      </mesh>
      
      {/* Roof */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[10.5, 0.5, 8.5]} />
        <meshStandardMaterial color="#7f8c8d" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Door */}
      <mesh position={[0, 1, 4.01]} rotation={[0, 0, 0]}>
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial color="#34495e" />
      </mesh>
      
      {/* Windows */}
      <group>
        <mesh position={[3, 1.5, 4.01]}>
          <boxGeometry args={[1.5, 1.5, 0.1]} />
          <meshStandardMaterial color="#3498db" transparent opacity={0.7} />
        </mesh>
        <mesh position={[-3, 1.5, 4.01]}>
          <boxGeometry args={[1.5, 1.5, 0.1]} />
          <meshStandardMaterial color="#3498db" transparent opacity={0.7} />
        </mesh>
      </group>
      
      {/* HVAC Unit */}
      <mesh position={[0, 2.5, -2]}>
        <boxGeometry args={[3, 0.5, 2]} />
        <meshStandardMaterial color="#95a5a6" />
      </mesh>
      
      {/* Stairs */}
      <mesh position={[0, -0.5, 5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[3, 0.5, 2]} />
        <meshStandardMaterial color="#7f8c8d" />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[11, 0.2, 9]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}
