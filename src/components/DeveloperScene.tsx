import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { Platform } from './Platform'
import { DeveloperCharacter } from './DeveloperCharacter'
import { HolographicBrain } from './HolographicBrain'
import { getGlowSprite } from '../utils/spriteTexture'
import { cn } from '../utils/cn'

/** Neon key/rim lighting rig for the hero scene. */
function Lights() {
  return (
    <>
      <ambientLight intensity={0.55} color="#43548c" />
      <pointLight position={[-4, 3.5, 3]} intensity={70} distance={22} color="#8b2cff" />
      <pointLight position={[4.5, 3, 3.5]} intensity={65} distance={22} color="#00d9ff" />
      <pointLight position={[0, 5, -4]} intensity={55} distance={24} color="#1677ff" />
      <spotLight
        position={[0, 6.5, 3]}
        angle={0.55}
        penumbra={1}
        intensity={110}
        distance={28}
        color="#dbe9ff"
      />
    </>
  )
}

/** Keeps the whole composition framed correctly at every aspect ratio. */
function CameraRig() {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return
    const aspect = size.width / Math.max(1, size.height)
    const distance = aspect < 0.85 ? 9.4 : aspect < 1.25 ? 7.8 : 6.5
    camera.position.set(0, 0.15, distance)
    camera.lookAt(0, 0.15, 0)
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])

  return null
}

/** Damped mouse-parallax wrapper — disabled for reduced-motion users. */
function ParallaxRig({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group || !enabled) return
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, state.pointer.x * 0.26, 3, delta)
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, -state.pointer.y * 0.13, 3, delta)
  })

  return <group ref={groupRef}>{children}</group>
}

/** Sparse drifting motes that give the scene depth. */
function SceneParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const reducedMotion = useReducedMotion() ?? false

  const positions = useMemo(() => {
    const count = 260
    const array = new Float32Array(count * 3)
    for (let index = 0; index < count; index++) {
      const radius = 2.8 + Math.random() * 3.6
      const theta = Math.random() * Math.PI * 2
      array[index * 3] = Math.cos(theta) * radius
      array[index * 3 + 1] = (Math.random() - 0.35) * 5.5
      array[index * 3 + 2] = Math.sin(theta) * radius * 0.7
    }
    return array
  }, [])

  useFrame((state, delta) => {
    const points = pointsRef.current
    if (!points || reducedMotion) return
    points.rotation.y += delta * 0.02
    points.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.18
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#7fe9ff"
        map={getGlowSprite()}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function SceneContent({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <ParallaxRig enabled={!reducedMotion}>
      <group position={[0, -1.5, 0]}>
        <Platform />
        <DeveloperCharacter position={[-0.55, 0, 0.3]} />
        <HolographicBrain position={[0.95, 2.5, -0.2]} scale={0.68} />
        <SceneParticles />
      </group>
    </ParallaxRig>
  )
}

/**
 * Hero 3D scene: interactive platform, VR developer, holographic brain,
 * orbital rings, particles and pointer parallax.
 *
 * Lazy-loaded by the parent with React.lazy, pauses when scrolled out of view,
 * and shows a loading indicator until the WebGL context is ready.
 */
export function DeveloperScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting))
      },
      { threshold: 0.05 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        className="!absolute inset-0"
        dpr={[1, 1.8]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0.15, 6.5], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => setReady(true)}
      >
        <CameraRig />
        <Lights />
        <SceneContent reducedMotion={reducedMotion} />
      </Canvas>

      {/* Loading indicator — fades out once the scene is live */}
      <div
        className={cn(
          'absolute inset-0 grid place-items-center transition-opacity duration-700',
          ready ? 'pointer-events-none opacity-0' : 'opacity-100',
        )}
        aria-hidden={ready}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan/25 border-t-cyan" />
          <p className="font-mono text-[0.65rem] tracking-[0.32em] text-cyan/80">
            INITIALISING 3D SCENE
          </p>
        </div>
      </div>
    </div>
  )
}
