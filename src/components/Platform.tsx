import { useEffect, useMemo, useRef, useState } from 'react'
import { ContactShadows, Grid } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

/** Radial glow texture generated at runtime (no external asset needed). */
function createGlowTexture(): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const context = canvas.getContext('2d')

  if (context) {
    const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(0, 217, 255, 0.55)')
    gradient.addColorStop(0.45, 'rgba(139, 44, 255, 0.22)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 256, 256)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const TICK_COUNT = 12

/**
 * Interactive holographic platform: infinite neon grid, glowing disc, radial
 * tick marks, contact shadow and a pointer-reactive rim.
 */
export function Platform() {
  const reducedMotion = useReducedMotion() ?? false
  const [hovered, setHovered] = useState(false)
  const rimRef = useRef<THREE.Mesh>(null)
  const ticksRef = useRef<THREE.Group>(null)

  const glowTexture = useMemo(() => createGlowTexture(), [])
  useEffect(() => () => glowTexture.dispose(), [glowTexture])

  useFrame((_, delta) => {
    if (ticksRef.current && !reducedMotion) {
      ticksRef.current.rotation.z += delta * 0.12
    }
    if (rimRef.current) {
      const material = rimRef.current.material as THREE.MeshBasicMaterial
      const target = hovered ? 1 : 0.55
      material.opacity += (target - material.opacity) * Math.min(1, delta * 6)
    }
  })

  return (
    <group>
      {/* Infinite neon floor grid */}
      <Grid
        position={[0, 0.012, 0]}
        args={[26, 26]}
        cellSize={0.62}
        cellThickness={0.55}
        cellColor="#1677ff"
        sectionSize={2.48}
        sectionThickness={1}
        sectionColor="#8b2cff"
        fadeDistance={17}
        fadeStrength={1.4}
        infiniteGrid
      />

      {/* Platform disc */}
      <mesh
        position={[0, -0.06, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[2.35, 2.5, 0.12, 72]} />
        <meshStandardMaterial color="#080d24" roughness={0.35} metalness={0.9} />
      </mesh>

      {/* Radial under-glow */}
      <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.3, 64]} />
        <meshBasicMaterial
          map={glowTexture}
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer rim (brightens on hover) */}
      <mesh ref={rimRef} position={[0, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 2.42, 96]} />
        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner accent ring */}
      <mesh position={[0, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.62, 1.66, 96]} />
        <meshBasicMaterial
          color="#8b2cff"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rotating tick marks */}
      <group ref={ticksRef} position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {Array.from({ length: TICK_COUNT }).map((_, index) => {
          const angle = (index / TICK_COUNT) * Math.PI * 2
          return (
            <mesh
              key={index}
              position={[Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0]}
              rotation={[0, 0, angle]}
            >
              <planeGeometry args={[0.26, 0.045]} />
              <meshBasicMaterial
                color={index % 3 === 0 ? '#00d9ff' : '#1677ff'}
                transparent
                opacity={0.9}
                side={THREE.DoubleSide}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          )
        })}
      </group>

      {/* Soft contact shadow beneath the character */}
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.6}
        scale={9}
        blur={2.4}
        far={4}
        resolution={512}
        frames={1}
        color="#000000"
      />
    </group>
  )
}
