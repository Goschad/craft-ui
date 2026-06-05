"use client"

/**
 * TiltCard
 * A card that tilts in 3D toward the mouse cursor using spring physics.
 *
 * @prop children         - Content rendered inside the card
 * @prop className        - Additional CSS classes for the root element
 * @prop maxTilt          - Maximum tilt angle in degrees (default: 15)
 * @prop scale            - Scale factor on hover (default: 1.05)
 * @prop perspective      - Perspective distance in px (default: 1000)
 * @prop springStiffness  - Spring stiffness (default: 300)
 * @prop springDamping    - Spring damping (default: 30)
 */

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
  perspective?: number
  springStiffness?: number
  springDamping?: number
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 15,
  scale = 1.05,
  perspective = 1000,
  springStiffness = 300,
  springDamping = 30,
}: TiltCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const springConfig = { stiffness: springStiffness, damping: springDamping }

  const rotateX = useSpring(
    useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    springConfig
  )
  const rotateY = useSpring(
    useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    springConfig
  )
  const scaleSpring = useSpring(1, springConfig)

  if (reduce) {
    return (
      <div className={className}>
        {children}
      </div>
    )
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(x)
    rawY.set(y)
  }

  function handleMouseEnter() {
    scaleSpring.set(scale)
  }

  function handleMouseLeave() {
    rawX.set(0)
    rawY.set(0)
    scaleSpring.set(1)
  }

  return (
    <div style={{ perspective: perspective + "px" }} className={className}>
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          scale: scaleSpring,
          transformStyle: "preserve-3d",
          transformPerspective: perspective,
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default TiltCard
