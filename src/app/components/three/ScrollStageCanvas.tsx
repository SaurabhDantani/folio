'use client'

import React, { Component, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ArchitecturalCore, { ScrollSceneState } from './ArchitecturalCore'
import { useTheme } from '@/app/context/ThemeContext'

gsap.registerPlugin(ScrollTrigger)

interface ErrorBoundaryState {
  hasError: boolean
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

export default function ScrollStageCanvas() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [mounted, setMounted] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const scrollStateRef = useRef<ScrollSceneState>({
    x: 1.75,
    y: 0.05,
    scale: 1.0,
    rotY: 0.25,
    rotX: 0.1,
    ringTilt: 0,
    opacity: 1,
  })

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const ctx = gsap.context(() => {
      const target = scrollStateRef.current

      // Continuous ScrollTrigger choreography spanning the entire homepage
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#home-scroll-root',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.25,
        },
      })

      // Stage 1 -> Stage 2 (Selected Work / Case Studies): glide softly left
      tl.to(target, {
        x: -1.85,
        y: -0.08,
        scale: 0.82,
        rotY: Math.PI * 0.75,
        rotX: 0.32,
        ringTilt: 0.45,
        duration: 0.35,
        ease: 'power2.inOut',
      })

      // Stage 2 -> Stage 3 (Capabilities & Process): drift gently right
      tl.to(target, {
        x: 1.72,
        y: -0.12,
        scale: 0.76,
        rotY: Math.PI * 1.45,
        rotX: -0.18,
        ringTilt: -0.35,
        duration: 0.35,
        ease: 'power2.inOut',
      })

      // Stage 3 -> Stage 4 (Interactive Project Studio): center calmly behind brief card
      tl.to(target, {
        x: 0,
        y: 0.1,
        scale: 0.9,
        rotY: Math.PI * 2.1,
        rotX: 0.15,
        ringTilt: 0.2,
        duration: 0.3,
        ease: 'power2.out',
      })
    })

    return () => ctx.revert()
  }, [mounted])

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-1/4 right-[10%] w-[420px] h-[420px] rounded-full bg-sky-500/[0.06] blur-3xl" />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Subtle architectural ambient gradient behind WebGL canvas */}
      <div className="absolute -top-40 right-[-5%] w-[640px] h-[640px] rounded-full bg-sky-500/[0.045] dark:bg-sky-400/[0.05] blur-[120px]" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[520px] h-[520px] rounded-full bg-slate-400/[0.05] dark:bg-blue-500/[0.04] blur-[120px]" />

      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          className="w-full h-full"
        >
          <ArchitecturalCore
            scrollStateRef={scrollStateRef}
            isDark={isDark}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
