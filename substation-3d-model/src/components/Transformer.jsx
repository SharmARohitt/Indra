import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useBox } from '@react-three/cannon'

export default function Transformer({ position = [0, 0, 0], onClick }) {
  const group = useRef()
  const [ref] = useBox(() => ({
    mass: 0,
    position,
    args: [5, 4, 8],
    userData: { name: 'Power Transformer' }
  }))

  // This is a placeholder - in a real project, you would import a proper 3D model
  // const { nodes, materials } = useGLTF('/models/transformer.glb')

  return (
    <group ref={ref} dispose={null} onClick={onClick}>
      {/* Main Tank */}
      <mesh castShadow position={[0, 2, 0]}>
        <cylinderGeometry args={[3, 3, 4, 32]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>
      
      {/* Radiators */}
      <mesh position={[2.5, 2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[1.5, 5, 3]} />
        <meshStandardMaterial color="#34495e" />
      </mesh>
      
      {/* Bushings */}
      <group position={[0, 2, 2.5]}>
        <mesh position={[1, 1.5, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 1, 16]} />
          <meshStandardMaterial color="#ecf0f1" />
        </mesh>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 1, 16]} />
          <meshStandardMaterial color="#f1c40f" />
        </mesh>
        <mesh position={[-1, 1.5, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 1, 16]} />
          <meshStandardMaterial color="#e74c3c" />
        </mesh>
      </group>
      
      {/* Conservator Tank */}
      <mesh position={[0, 4.5, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 0.5, 32]} />
        <meshStandardMaterial color="#7f8c8d" />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[6, 0.2, 9]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}

// In a real project, preload the GLTF model
// useGLTF.preload('/models/transformer.glb')
