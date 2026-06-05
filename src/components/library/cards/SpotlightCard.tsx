"use client"

/**
 * SpotlightCard
 * A card with a radial spotlight that follows the mouse cursor.
 *
 * @prop children        - Content rendered inside the card
 * @prop className       - Additional CSS classes for the root element
 * @prop spotlightSize   - Radius of the spotlight in px (default: 250)
 * @prop spotlightColor  - Spotlight fill color (default: "rgba(255,255,255,0.08)")
 * @prop borderColor     - Card border color (default: "rgba(255,255,255,0.1)")
 */

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightSize?: number
  spotlightColor?: string
  borderColor?: string
}

export function SpotlightCard({
  children,
  className = "",
  spotlightSize = 250,
  spotlightColor = "rgba(255,255,255,0.08)",
  borderColor = "rgba(255,255,255,0.1)",
}: SpotlightCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const spotlight = useMotionTemplate`radial-gradient(${spotlightSize}px at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  if (reduce) {
    return (
      <div
        ref={ref}
        className={className}
        style={{
          position: "relative",
          border: "1px solid " + borderColor,
          borderRadius: "12px",
          padding: "24px",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 10 }}>{children}</div>
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        position: "relative",
        border: "1px solid " + borderColor,
        borderRadius: "12px",
        padding: "24px",
        overflow: "hidden",
      }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: spotlight,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
      <div style={{ position: "relative", zIndex: 10 }}>{children}</div>
    </motion.div>
  )
}

export default SpotlightCard
