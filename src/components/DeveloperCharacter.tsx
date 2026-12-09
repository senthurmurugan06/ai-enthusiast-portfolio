import { useEffect, useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

interface DeveloperCharacterProps {
  position?: [number, number, number]
}

/**
 * Futuristic developer character wearing a split cyan/purple VR visor.
 *
 * Built entirely from procedural primitives (no external model) so the scene
 * stays original, lightweight and licence-clean. The figure tracks the pointer
 * with its head and torso for a responsive, "alive" feel.
 */
export function DeveloperCharacter({ position = [0, 0, 0] }: DeveloperCharacterProps) {
  const reducedMotion = useReducedMotion() ?? false
  const rootRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)

  // Shared materials keep draw-call state changes low.
  const materials = useMemo(
    () => ({
      shell: new THREE.MeshStandardMaterial({
        color: '#161e46',
        roughness: 0.38,
        metalness: 0.85,
      }),
      dark: new THREE.MeshStandardMaterial({
        color: '#0a0f28',
        roughness: 0.45,
        metalness: 0.8,
      }),
      visor: new THREE.MeshStandardMaterial({
        color: '#070b1f',
        roughness: 0.25,
        metalness: 0.9,
      }),
      cyan: new THREE.MeshBasicMaterial({ color: '#00d9ff' }),
      purple: new THREE.MeshBasicMaterial({ color: '#8b2cff' }),
    }),
    [],
  )

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose())
    },
    [materials],
  )

  useFrame((state, delta) => {
    const { pointer, clock } = state

    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        pointer.x * 0.3,
        3,
        delta,
      )
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        -pointer.y * 0.05,
        3,
        delta,
      )
    }

    if (headRef.current && !reducedMotion) {
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        pointer.x * 0.42,
        4,
        delta,
      )
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        -pointer.y * 0.22,
        4,
        delta,
      )
    }

    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2) * 0.12)
    }
  })

  return (
    <group ref={rootRef} position={position}>
      {/* ---------------------------- legs ---------------------------- */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.17, 0, 0]}>
          <mesh material={materials.dark} position={[0, 0.06, 0.02]}>
            <boxGeometry args={[0.2, 0.12, 0.34]} />
          </mesh>
          <mesh material={materials.shell} position={[0, 0.42, 0]}>
            <capsuleGeometry args={[0.095, 0.34, 6, 16]} />
          </mesh>
          <mesh material={materials.shell} position={[0, 0.78, 0]}>
            <capsuleGeometry args={[0.11, 0.3, 6, 16]} />
          </mesh>
          {/* knee light strip */}
          <mesh material={materials.cyan} position={[0, 0.6, 0.095]}>
            <boxGeometry args={[0.07, 0.022, 0.02]} />
          </mesh>
          {/* shin light strip */}
          <mesh material={materials.purple} position={[0, 0.34, 0.085]}>
            <boxGeometry args={[0.05, 0.14, 0.018]} />
          </mesh>
        </group>
      ))}

      {/* ---------------------------- hips ---------------------------- */}
      <RoundedBox
        args={[0.46, 0.24, 0.32]}
        radius={0.08}
        smoothness={4}
        position={[0, 1.06, 0]}
        material={materials.shell}
      />
      <mesh material={materials.purple} position={[0, 1.17, 0]}>
        <boxGeometry args={[0.5, 0.035, 0.35]} />
      </mesh>

      {/* --------------------------- torso ---------------------------- */}
      <RoundedBox
        args={[0.62, 0.56, 0.36]}
        radius={0.1}
        smoothness={4}
        position={[0, 1.44, 0]}
        material={materials.shell}
      />

      {/* Chest core */}
      <mesh ref={coreRef} material={materials.cyan} position={[0, 1.5, 0.185]}>
        <sphereGeometry args={[0.075, 24, 16]} />
      </mesh>
      <mesh material={materials.cyan} position={[0, 1.5, 0.185]} scale={2.4}>
        <sphereGeometry args={[0.075, 16, 12]} />
      </mesh>
      {/* Chest vent lines */}
      <mesh material={materials.cyan} position={[0, 1.3, 0.185]}>
        <boxGeometry args={[0.3, 0.02, 0.012]} />
      </mesh>
      <mesh material={materials.cyan} position={[0, 1.24, 0.185]}>
        <boxGeometry args={[0.2, 0.016, 0.012]} />
      </mesh>

      {/* --------------------------- arms ----------------------------- */}
      {[-1, 1].map((side) => (
        <group key={`arm-${side}`} position={[side * 0.38, 1.64, 0]}>
          <mesh material={materials.shell}>
            <sphereGeometry args={[0.135, 22, 16]} />
          </mesh>
          <mesh
            material={materials.shell}
            position={[side * 0.06, -0.24, 0]}
            rotation={[0, 0, side * 0.14]}
          >
            <capsuleGeometry args={[0.085, 0.26, 6, 14]} />
          </mesh>
          <mesh
            material={materials.shell}
            position={[side * 0.12, -0.55, 0.04]}
            rotation={[0.16, 0, side * 0.1]}
          >
            <capsuleGeometry args={[0.075, 0.24, 6, 14]} />
          </mesh>
          <mesh material={materials.dark} position={[side * 0.15, -0.76, 0.08]}>
            <sphereGeometry args={[0.078, 16, 12]} />
          </mesh>
          {/* Forearm light strip */}
          <mesh material={materials.cyan} position={[side * 0.14, -0.5, 0.115]}>
            <boxGeometry args={[0.03, 0.16, 0.016]} />
          </mesh>
        </group>
      ))}

      {/* --------------------------- neck ----------------------------- */}
      <mesh material={materials.dark} position={[0, 1.76, 0]}>
        <cylinderGeometry args={[0.085, 0.1, 0.16, 20]} />
      </mesh>

      {/* --------------------------- head ----------------------------- */}
      <group ref={headRef} position={[0, 2.0, 0]}>
        <RoundedBox
          args={[0.44, 0.42, 0.42]}
          radius={0.14}
          smoothness={4}
          material={materials.shell}
        />

        {/* VR headset body */}
        <RoundedBox
          args={[0.52, 0.23, 0.26]}
          radius={0.075}
          smoothness={4}
          position={[0, 0.03, 0.15]}
          material={materials.visor}
        />

        {/* Split visor: cyan / purple */}
        <mesh material={materials.cyan} position={[-0.118, 0.03, 0.285]}>
          <planeGeometry args={[0.2, 0.14]} />
        </mesh>
        <mesh material={materials.purple} position={[0.118, 0.03, 0.285]}>
          <planeGeometry args={[0.2, 0.14]} />
        </mesh>

        {/* Visor light spill */}
        <pointLight position={[0, 0.03, 0.5]} intensity={5} distance={2.4} color="#00d9ff" />

        {/* Headset strap */}
        <mesh material={materials.dark} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.03, -0.02]}>
          <torusGeometry args={[0.28, 0.03, 10, 40]} />
        </mesh>

        {/* Antenna */}
        <mesh material={materials.dark} position={[0.15, 0.27, -0.06]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.008, 0.013, 0.16, 8]} />
        </mesh>
        <mesh material={materials.cyan} position={[0.17, 0.36, -0.06]}>
          <sphereGeometry args={[0.026, 12, 10]} />
        </mesh>

        {/* Ear modules */}
        {[-1, 1].map((side) => (
          <mesh key={`ear-${side}`} material={materials.cyan} position={[side * 0.23, 0.02, 0]}>
            <boxGeometry args={[0.02, 0.1, 0.1]} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
