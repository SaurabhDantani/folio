'use client'

import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

export interface ScrollSceneState {
  x: number
  y: number
  scale: number
  rotY: number
  rotX: number
  ringTilt: number
  opacity: number
}

interface ArchitecturalCoreProps {
  scrollStateRef: React.MutableRefObject<ScrollSceneState>
  isDark: boolean
  reducedMotion: boolean
}

export default function ArchitecturalCore({
  scrollStateRef,
  isDark,
  reducedMotion,
}: ArchitecturalCoreProps) {
  const rootGroupRef = useRef<THREE.Group>(null)
  const coreMeshRef = useRef<THREE.Mesh>(null)
  const innerLatticeRef = useRef<THREE.Mesh>(null)
  const ringOneRef = useRef<THREE.Mesh>(null)
  const ringTwoRef = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()

  // Responsive horizontal offset so the 3D sculpture never crowds mobile copy
  const isCompact = viewport.width < 6.5

  useFrame((state, delta) => {
    const group = rootGroupRef.current
    if (!group) return

    const s = scrollStateRef.current
    const dt = Math.min(delta, 0.05)
    const targetX = isCompact ? s.x * 0.22 : s.x
    const targetY = isCompact ? s.y + 0.55 : s.y
    const targetScale = isCompact ? s.scale * 0.64 : s.scale

    // Smoothly interpolate toward GSAP ScrollTrigger targets + subtle pointer parallax
    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.22
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.16

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX + pointerX, dt * 4.5)
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY + pointerY, dt * 4.5)

    const currentScale = group.scale.x
    const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, dt * 4.5)
    group.scale.setScalar(nextScale)

    // Gentle continuous architectural motion
    const t = state.clock.getElapsedTime()
    const idleSpin = reducedMotion ? 0 : t * 0.14

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y = THREE.MathUtils.lerp(
        coreMeshRef.current.rotation.y,
        s.rotY + idleSpin + pointerX * 0.35,
        dt * 4
      )
      coreMeshRef.current.rotation.x = THREE.MathUtils.lerp(
        coreMeshRef.current.rotation.x,
        s.rotX + Math.sin(t * 0.35) * 0.12 - pointerY * 0.25,
        dt * 4
      )
    }

    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.y = -idleSpin * 0.65 + s.rotY * 0.4
      innerLatticeRef.current.rotation.z = idleSpin * 0.35
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = idleSpin * 0.5
      ringOneRef.current.rotation.x = THREE.MathUtils.lerp(
        ringOneRef.current.rotation.x,
        1.15 + s.ringTilt,
        dt * 3.5
      )
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -idleSpin * 0.4
      ringTwoRef.current.rotation.y = THREE.MathUtils.lerp(
        ringTwoRef.current.rotation.y,
        0.55 - s.ringTilt * 0.6,
        dt * 3.5
      )
    }
  })

  const coreColor = isDark ? '#9ec5e6' : '#334155'
  const sheenColor = isDark ? '#bae6fd' : '#0284c7'
  const ringColor = isDark ? '#7dd3fc' : '#475569'
  const latticeColor = isDark ? '#e2e8f0' : '#64748b'

  return (
    <>
      {/* Soft, calm architectural lighting */}
      <ambientLight intensity={isDark ? 0.45 : 0.75} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={isDark ? 1.35 : 1.6}
        color={isDark ? '#e0f2fe' : '#ffffff'}
      />
      <pointLight
        position={[-4, -3, 2]}
        intensity={isDark ? 0.9 : 0.6}
        color="#38bdf8"
      />

      {/* Procedural studio reflections (zero network requests) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.2 : 1.8}
            color="#e0f2fe"
            position={[0, 5, -5]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="circle"
            intensity={isDark ? 1.6 : 1.3}
            color="#7dd3fc"
            position={[6, 2, 3]}
            scale={3}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color={isDark ? '#334155' : '#cbd5e1'}
            position={[-6, -3, 2]}
            scale={[8, 4, 1]}
          />
        </group>
      </Environment>

      <group ref={rootGroupRef} position={[1.75, 0.05, 0]}>
        <Float
          speed={reducedMotion ? 0 : 1.4}
          rotationIntensity={reducedMotion ? 0 : 0.16}
          floatIntensity={reducedMotion ? 0 : 0.28}
        >
          {/* Sculptural Satin-Metallic Twisted Core */}
          <mesh ref={coreMeshRef}>
            <torusKnotGeometry args={[0.92, 0.26, 180, 32, 2, 3]} />
            <meshPhysicalMaterial
              color={coreColor}
              metalness={0.82}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
              iridescence={0.42}
              iridescenceIOR={1.35}
              sheen={0.5}
              sheenColor={sheenColor}
              envMapIntensity={isDark ? 1.2 : 1.0}
            />
          </mesh>

          {/* Subtle Geodesic Architectural Wireframe */}
          <mesh ref={innerLatticeRef}>
            <icosahedronGeometry args={[1.65, 1]} />
            <meshBasicMaterial
              color={latticeColor}
              wireframe
              transparent
              opacity={isDark ? 0.09 : 0.11}
            />
          </mesh>

          {/* Precision Orbital Ring 1 */}
          <mesh ref={ringOneRef} rotation={[1.15, 0.3, 0]}>
            <torusGeometry args={[1.88, 0.01, 16, 120]} />
            <meshStandardMaterial
              color={ringColor}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={isDark ? 0.45 : 0.35}
            />
          </mesh>

          {/* Precision Orbital Ring 2 */}
          <mesh ref={ringTwoRef} rotation={[-0.75, 0.55, 0.4]}>
            <torusGeometry args={[2.18, 0.007, 16, 120]} />
            <meshStandardMaterial
              color={latticeColor}
              metalness={0.85}
              roughness={0.25}
              transparent
              opacity={isDark ? 0.25 : 0.2}
            />
          </mesh>
        </Float>

        {/* Calm Floating Micro-Particles */}
        {!reducedMotion && (
          <Sparkles
            count={40}
            scale={5.5}
            size={1.4}
            speed={0.22}
            opacity={isDark ? 0.32 : 0.22}
            color={isDark ? '#7dd3fc' : '#64748b'}
          />
        )}
      </group>
    </>
  )
}
