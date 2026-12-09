import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

interface RingSpec {
  radius: number
  tube: number
  color: string
  rotation: [number, number, number]
  speed: number
}

/** Three tilted, counter-rotating orbital rings with travelling light nodes. */
const RINGS: RingSpec[] = [
  { radius: 1.5, tube: 0.012, color: '#00d9ff', rotation: [Math.PI / 2, 0, 0.3], speed: 0.55 },
  { radius: 1.78, tube: 0.01, color: '#8b2cff', rotation: [Math.PI / 2 + 0.62, 0.3, 0], speed: -0.4 },
  { radius: 2.05, tube: 0.008, color: '#1677ff', rotation: [Math.PI / 2 - 0.42, 0, 0.62], speed: 0.3 },
]

interface OrbitalRingsProps {
  position?: [number, number, number]
  scale?: number
}

/** Rotating glowing orbital rings (rendered around the holographic brain). */
export function OrbitalRings({ position = [0, 0, 0], scale = 1 }: OrbitalRingsProps) {
  const reducedMotion = useReducedMotion() ?? false
  const rootRef = useRef<THREE.Group>(null)
  const dotRefs = useRef<Array<THREE.Group | null>>([])
  const angles = useRef([0.4, 2.2, 4.1])

  useFrame((state, delta) => {
    if (rootRef.current && !reducedMotion) {
      // Slow collective wobble keeps the ring set feeling alive.
      rootRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.16) * 0.16
      rootRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.12) * 0.07
    }

    if (reducedMotion) return

    RINGS.forEach((ring, index) => {
      angles.current[index] += ring.speed * delta
      const dot = dotRefs.current[index]
      if (!dot) return
      const angle = angles.current[index]
      dot.position.set(Math.cos(angle) * ring.radius, Math.sin(angle) * ring.radius, 0)
    })
  })

  return (
    <group ref={rootRef} position={position} scale={scale}>
      {RINGS.map((ring, index) => (
        <group key={`${ring.radius}-${index}`} rotation={ring.rotation}>
          <mesh>
            <torusGeometry args={[ring.radius, ring.tube, 8, 140]} />
            <meshBasicMaterial
              color={ring.color}
              transparent
              opacity={0.9}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Travelling light node: bright core + additive halo */}
          <group
            ref={(element) => {
              dotRefs.current[index] = element
            }}
          >
            <mesh>
              <sphereGeometry args={[0.042, 14, 10]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh scale={3.2}>
              <sphereGeometry args={[0.042, 12, 8]} />
              <meshBasicMaterial
                color={ring.color}
                transparent
                opacity={0.35}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  )
}
