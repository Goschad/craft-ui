"use client"

/**
 * ParticleBurst
 * Container that emits a burst of particles on click.
 *
 * @prop children         - Content rendered inside the container
 * @prop className        - Additional CSS classes for the root element
 * @prop particleCount    - Number of particles per burst (default: 12)
 * @prop particleColors   - Array of particle colors (default: white/zinc tones)
 * @prop minSize          - Minimum particle diameter in pixels (default: 4)
 * @prop maxSize          - Maximum particle diameter in pixels (default: 10)
 * @prop minDistance      - Minimum burst travel distance in pixels (default: 60)
 * @prop maxDistance      - Maximum burst travel distance in pixels (default: 120)
 * @prop duration         - Particle animation duration in seconds (default: 0.8)
 */

import { useState, useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface ParticleBurstProps {
  children?: ReactNode
  className?: string
  particleCount?: number
  particleColors?: string[]
  minSize?: number
  maxSize?: number
  minDistance?: number
  maxDistance?: number
  duration?: number
}

interface Burst {
  id: number
  x: number
  y: number
  particles: ParticleData[]
}

interface ParticleData {
  angle: number
  distance: number
  size: number
  color: string
}

const DEFAULT_COLORS = [
  "#ffffff",
  "#e4e4e7",
  "#a1a1aa",
  "#71717a",
  "#d4d4d8",
  "#f4f4f5",
]

export function ParticleBurst({
  children,
  className = "",
  particleCount = 12,
  particleColors = DEFAULT_COLORS,
  minSize = 4,
  maxSize = 10,
  minDistance = 60,
  maxDistance = 120,
  duration = 0.8,
}: ParticleBurstProps) {
  const reduce = useReducedMotion()
  const [bursts, setBursts] = useState<Burst[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const particles: ParticleData[] = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5
      const distance = minDistance + Math.random() * (maxDistance - minDistance)
      const size = minSize + Math.random() * (maxSize - minSize)
      const color = particleColors[Math.floor(Math.random() * particleColors.length)]
      return { angle, distance, size, color }
    })

    setBursts((prev) => [...prev, { id: Date.now(), x, y, particles }])
  }

  const removeBurst = (id: number) => {
    setBursts((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <div
      ref={containerRef}
      className={"relative" + (className ? " " + className : "")}
      style={{ position: "relative", overflow: "visible" }}
      onClick={handleClick}
    >
      {children}
      {bursts.map((burst) => (
        <div key={burst.id} style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
          {burst.particles.map((particle, i) => (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                left: burst.x,
                top: burst.y,
                width: particle.size,
                height: particle.size,
                borderRadius: "50%",
                background: particle.color,
                translateX: "-50%",
                translateY: "-50%",
                pointerEvents: "none",
              }}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{
                x: Math.cos(particle.angle) * particle.distance,
                y: Math.sin(particle.angle) * particle.distance,
                scale: 0.95,
                opacity: 0,
              }}
              transition={{ duration, ease: "easeOut" }}
              onAnimationComplete={i === burst.particles.length - 1 ? () => removeBurst(burst.id) : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default ParticleBurst
