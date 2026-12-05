'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const ScrollStageCanvas = dynamic(
  () => import('./three/ScrollStageCanvas'),
  { ssr: false }
)

export default function HomeExperience({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div id="home-scroll-root" className="relative bg-architectural-grid">
      <ScrollStageCanvas />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
