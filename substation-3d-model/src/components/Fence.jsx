import { useRef } from 'react'
import { useBox } from '@react-three/cannon'

export default function Fence({ position = [0, 0, 0], onClick }) {
  const [ref] = useBox(() => ({
    mass: 0,
    position,
    args: [100, 3, 0.1],
    userData: { name: 'Perimeter Fence' }
  }))

  const createFencePost = (x, z) => (
    <mesh position={[x, 1.5, z]} castShadow>
      <cylinderGeometry args={[0.1, 0.1, 3, 8]} />
      <meshStandardMaterial color="#7f8c8d" metalness={0.8} roughness={0.2} />
    </mesh>
  )

  const createFenceSegment = (startX, startZ, endX, endZ) => {
    const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endZ - startZ, 2))
    const angle = Math.atan2(endZ - startZ, endX - startX)
    
    return (
      <mesh 
        position={[(startX + endX) / 2, 1, (startZ + endZ) / 2]} 
        rotation={[0, -angle, 0]}
      >
        <boxGeometry args={[length, 0.05, 0.05]} />
        <meshStandardMaterial color="#bdc3c7" metalness={0.8} roughness={0.2} />
      </mesh>
    )
  }

  // Create fence posts and rails
  const fencePosts = []
  const fenceRails = []
  
  // Perimeter fence (simplified for now)
  const size = 50
  const spacing = 5
  
  // Top and bottom rails
  for (let x = -size; x <= size; x += spacing) {
    fencePosts.push(createFencePost(x, -size))  // Bottom
    fencePosts.push(createFencePost(x, size))   // Top
    
    if (x > -size) {
      fenceRails.push(createFenceSegment(x - spacing, -size, x, -size))  // Bottom rail
      fenceRails.push(createFenceSegment(x - spacing, size, x, size))    // Top rail
    }
  }
  
  // Left and right rails
  for (let z = -size + spacing; z < size; z += spacing) {
    fencePosts.push(createFencePost(-size, z))  // Left
    fencePosts.push(createFencePost(size, z))   // Right
    
    fenceRails.push(createFenceSegment(-size, z - spacing, -size, z))  // Left rail
    fenceRails.push(createFenceSegment(size, z - spacing, size, z))    // Right rail
  }

  return (
    <group ref={ref} onClick={onClick}>
      {fencePosts}
      {fenceRails}
    </group>
  )
}
