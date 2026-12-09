import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { OrbitalRings } from './OrbitalRings'

/**
 * Builds a stylised brain mesh from a sphere.
 *
 * The sphere is displaced with two interfering wave fields to suggest gyri and
 * sulci, split along the superior longitudinal fissure, flattened at the base
 * and narrowed at the frontal pole — all original procedural geometry.
 */
function buildBrainGeometry(widthSegments: number, heightSegments: number): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(1, widthSegments, heightSegments)
  const attribute = geometry.attributes.position as THREE.BufferAttribute

  for (let index = 0; index < attribute.count; index++) {
    const x = attribute.getX(index)
    const y = attribute.getY(index)
    const z = attribute.getZ(index)

    // Gyri / sulci — two interfering wave fields.
    const folds =
      Math.sin(x * 9.5 + Math.sin(z * 6.5) * 2.1) * Math.cos(y * 8.5 + Math.sin(x * 5) * 1.7) +
      0.45 * Math.sin(z * 13 + y * 4) * Math.cos(x * 7)

    const ridge = 1 + folds * 0.038

    let px = x * ridge
    let py = y * ridge * 0.8
    let pz = z * ridge * 1.28

    // Superior longitudinal fissure between the two hemispheres.
    if (y > 0) {
      const cleft = Math.exp(-(x * x) / 0.01) * Math.min(1, y * 1.7)
      py -= cleft * 0.22
    }

    // Flatten the base of the brain.
    if (py < -0.5) py = -0.5 + (py + 0.5) * 0.35

    // Narrow the frontal pole.
    const frontal = Math.max(0, Math.min(1, (pz - 0.45) / 0.85))
    px *= 1 - frontal * 0.13

    attribute.setXYZ(index, px, py, pz)
  }

  attribute.needsUpdate = true
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
  return geometry
}

interface HolographicBrainProps {
  position?: [number, number, number]
  scale?: number
  /** Render the orbiting rings around the brain. */
  rings?: boolean
}

/** Holographic brain: translucent shell + wire net + vertex sparkles + scan ring. */
export function HolographicBrain({
  position = [0, 0, 0],
  scale = 1,
  rings = true,
}: HolographicBrainProps) {
  const reducedMotion = useReducedMotion() ?? false
  const spinRef = useRef<THREE.Group>(null)
  const scanRef = useRef<THREE.Mesh>(null)

  // Dense shell for the translucent body, coarse net for the holographic wire.
  const shellGeometry = useMemo(() => buildBrainGeometry(110, 80), [])
  const netGeometry = useMemo(() => buildBrainGeometry(44, 32), [])

  useEffect(
    () => () => {
      shellGeometry.dispose()
      netGeometry.dispose()
    },
    [shellGeometry, netGeometry],
  )

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime

    if (spinRef.current) {
      if (!reducedMotion) spinRef.current.rotation.y += delta * 0.16
      spinRef.current.scale.setScalar(1 + Math.sin(time * 1.5) * 0.018)
    }

    if (scanRef.current && !reducedMotion) {
      const y = Math.sin(time * 0.75) * 0.72
      const ringScale = Math.sqrt(Math.max(0.12, 1 - Math.pow(y / 1.05, 2)))
      scanRef.current.position.y = y
      scanRef.current.scale.set(ringScale, ringScale, 1)
    }
  })

  return (
    <group position={position} scale={scale}>
      <group ref={spinRef}>
        {/* Translucent shell */}
        <mesh geometry={shellGeometry}>
          <meshStandardMaterial
            color="#04203a"
            emissive="#00b4e6"
            emissiveIntensity={0.75}
            transparent
            opacity={0.42}
            roughness={0.2}
            metalness={0.1}
            depthWrite={false}
          />
        </mesh>

        {/* Holographic wire net */}
        <mesh geometry={netGeometry}>
          <meshBasicMaterial
            color="#8ff2ff"
            wireframe
            transparent
            opacity={0.34}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Vertex sparkles */}
        <points geometry={netGeometry}>
          <pointsMaterial
            color="#e6fdff"
            size={0.022}
            transparent
            opacity={0.72}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Cerebellum */}
        <group position={[0, -0.3, -0.78]} scale={[0.95, 0.66, 0.8]}>
          <mesh>
            <sphereGeometry args={[0.42, 40, 28]} />
            <meshStandardMaterial
              color="#04203a"
              emissive="#00b4e6"
              emissiveIntensity={0.7}
              transparent
              opacity={0.4}
              depthWrite={false}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.42, 18, 12]} />
            <meshBasicMaterial
              color="#8ff2ff"
              wireframe
              transparent
              opacity={0.3}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        {/* Brain stem */}
        <mesh position={[0, -0.46, -0.5]} rotation={[0.35, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.14, 0.44, 14, 1, true]} />
          <meshBasicMaterial
            color="#00d9ff"
            transparent
            opacity={0.5}
            wireframe
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Outer aura */}
        <mesh scale={1.55}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshBasicMaterial
            color="#8b2cff"
            transparent
            opacity={0.055}
            side={THREE.BackSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Holographic scan ring */}
        <mesh ref={scanRef} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.4, 0.007, 6, 96]} />
          <meshBasicMaterial
            color="#00d9ff"
            transparent
            opacity={0.85}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Internal light so the hologram illuminates its surroundings */}
        <pointLight color="#00d9ff" intensity={4} distance={6} />
      </group>

      {rings ? <OrbitalRings /> : null}
    </group>
  )
}
