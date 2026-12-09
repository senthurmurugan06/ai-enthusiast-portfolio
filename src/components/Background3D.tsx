import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { getGlowSprite } from '../utils/spriteTexture'

const PALETTE = ['#00d9ff', '#8b2cff', '#1677ff', '#ffffff']

/**
 * Global starfield rendered behind every section.
 * A single Points draw call keeps the cost negligible; particle count drops on
 * small screens to protect mobile frame rates.
 */
function Starfield() {
  const pointsRef = useRef<THREE.Points>(null)
  const reducedMotion = useReducedMotion() ?? false

  const { positions, colors } = useMemo(() => {
    const smallScreen = typeof window !== 'undefined' && window.innerWidth < 768
    const count = smallScreen ? 420 : 950
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const palette = PALETTE.map((hex) => new THREE.Color(hex))

    for (let index = 0; index < count; index++) {
      positions[index * 3] = (Math.random() - 0.5) * 28
      positions[index * 3 + 1] = (Math.random() - 0.5) * 18
      positions[index * 3 + 2] = (Math.random() - 0.5) * 16 - 3

      const source = palette[Math.floor(Math.random() * palette.length)]
      const strength = 0.4 + Math.random() * 0.6
      colors[index * 3] = source.r * strength
      colors[index * 3 + 1] = source.g * strength
      colors[index * 3 + 2] = source.b * strength
    }

    return { positions, colors }
  }, [])

  useFrame((state, delta) => {
    const points = pointsRef.current
    if (!points || reducedMotion) return
    points.rotation.y += delta * 0.012
    points.rotation.z += delta * 0.004
    points.position.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.4
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.11}
        sizeAttenuation
        map={getGlowSprite()}
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/**
 * Fixed full-viewport background canvas (particles) plus soft CSS nebulae.
 * Rendered once in App.tsx and shared by every section.
 */
export function Background3D() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* Soft nebula glows — pure CSS, zero GPU shader cost */}
      <div className="absolute -left-40 top-[-10%] h-[38rem] w-[38rem] rounded-full bg-neon/15 blur-[130px]" />
      <div className="absolute -right-32 top-[35%] h-[34rem] w-[34rem] rounded-full bg-cyan/10 blur-[130px]" />
      <div className="absolute bottom-[-15%] left-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-electric/10 blur-[130px]" />

      <Canvas
        className="!absolute inset-0"
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 9], fov: 50, near: 0.1, far: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <Starfield />
      </Canvas>
    </div>
  )
}
