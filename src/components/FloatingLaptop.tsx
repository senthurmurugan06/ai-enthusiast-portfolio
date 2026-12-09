import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, RoundedBox } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

interface CodeLine {
  y: number
  width: number
  color: string
}

/** Deterministic fake code layout rendered on the laptop screen. */
const CODE_LINES: CodeLine[] = [
  { y: 0.34, width: 0.52, color: '#8b2cff' },
  { y: 0.23, width: 0.86, color: '#00d9ff' },
  { y: 0.12, width: 0.68, color: '#61dafb' },
  { y: 0.01, width: 0.94, color: '#00d9ff' },
  { y: -0.1, width: 0.44, color: '#ffd43b' },
  { y: -0.21, width: 0.76, color: '#8b2cff' },
  { y: -0.32, width: 0.58, color: '#00d9ff' },
]

function Laptop() {
  const reducedMotion = useReducedMotion() ?? false
  const cursorRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!cursorRef.current) return
    const blink = reducedMotion ? 1 : Math.sin(state.clock.elapsedTime * 3.4) > 0 ? 1 : 0.15
    const material = cursorRef.current.material as THREE.MeshBasicMaterial
    material.opacity = blink
  })

  return (
    <group position={[0, -0.15, 0]}>
      {/* Base */}
      <RoundedBox args={[1.7, 0.09, 1.15]} radius={0.035} smoothness={4} position={[0, 0.045, 0]}>
        <meshStandardMaterial color="#131a3f" roughness={0.4} metalness={0.85} />
      </RoundedBox>

      {/* Keyboard deck */}
      <mesh position={[0, 0.093, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.4, 0.62]} />
        <meshStandardMaterial color="#080d24" roughness={0.65} metalness={0.4} />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.094, -0.36]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.5, 0.3]} />
        <meshStandardMaterial color="#0d1436" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Hinge glow strip */}
      <mesh position={[0, 0.085, -0.55]}>
        <boxGeometry args={[1.5, 0.02, 0.03]} />
        <meshBasicMaterial color="#00d9ff" />
      </mesh>

      {/* Screen assembly */}
      <group position={[0, 0.08, -0.55]} rotation={[-1.18, 0, 0]}>
        <RoundedBox args={[1.62, 1.05, 0.05]} radius={0.03} smoothness={4} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#131a3f" roughness={0.4} metalness={0.85} />
        </RoundedBox>

        {/* Display */}
        <mesh position={[0, 0.5, 0.031]}>
          <planeGeometry args={[1.46, 0.9]} />
          <meshBasicMaterial color="#050b1e" />
        </mesh>

        {/* Code lines */}
        {CODE_LINES.map((line) => (
          <mesh key={line.y} position={[-0.7 + line.width / 2, 0.5 + line.y, 0.034]}>
            <planeGeometry args={[line.width, 0.055]} />
            <meshBasicMaterial color={line.color} transparent opacity={0.9} />
          </mesh>
        ))}

        {/* Blinking cursor */}
        <mesh ref={cursorRef} position={[-0.06, 0.5 - 0.43, 0.034]}>
          <planeGeometry args={[0.07, 0.055]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={1} />
        </mesh>

        {/* Screen backlight spill */}
        <pointLight position={[0, 0.5, 0.35]} intensity={3.5} distance={2.4} color="#00d9ff" />
      </group>
    </group>
  )
}

/**
 * Small floating 3D laptop used in the About section.
 * Rendered in its own lightweight canvas with contact shadows.
 */
export function FloatingLaptop() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.15, 3.3], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} color="#5a6bb5" />
      <pointLight position={[-2.4, 2.4, 2]} intensity={30} distance={14} color="#8b2cff" />
      <pointLight position={[2.4, 1.8, 2.4]} intensity={26} distance={14} color="#00d9ff" />
      <pointLight position={[0, 3, -2]} intensity={22} distance={14} color="#1677ff" />

      <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.55} floatingRange={[-0.06, 0.06]}>
        <Laptop />
      </Float>

      <ContactShadows
        position={[0, -0.42, 0]}
        opacity={0.5}
        scale={6}
        blur={2.6}
        far={3}
        resolution={256}
        frames={1}
        color="#000000"
      />
    </Canvas>
  )
}
