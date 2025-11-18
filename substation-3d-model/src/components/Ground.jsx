import { useRef } from 'react'
import { usePlane } from '@react-three/cannon'
import { useTexture } from '@react-three/drei'

export default function Ground({ onClick }) {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.1, 0],
    type: 'Static',
    args: [200, 200],
    userData: { name: 'Ground Grid' }
  }))

  const texture = useTexture({
    map: 'textures/ground/rock_ground_diff_1k.jpg',
    displacementMap: 'textures/ground/rock_ground_disp_1k.png',
    normalMap: 'textures/ground/rock_ground_nor_gl_1k.jpg',
    roughnessMap: 'textures/ground/rock_ground_rough_1k.jpg',
    aoMap: 'textures/ground/rock_ground_ao_1k.jpg'
  })

  return (
    <mesh
      ref={ref}
      receiveShadow
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
    >
      <planeGeometry args={[200, 200, 100, 100]} />
      <meshStandardMaterial
        {...texture}
        displacementScale={0.5}
        displacementBias={-0.5}
      />
    </mesh>
  )
}
