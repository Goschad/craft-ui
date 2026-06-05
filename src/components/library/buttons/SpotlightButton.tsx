"use client"

/**
 * SpotlightButton
 * A button with a radial gradient spotlight that follows the cursor.
 *
 * @prop children        - Button content
 * @prop className       - Additional CSS classes
 * @prop spotlightSize   - Spotlight radius in pixels (default: 120)
 * @prop spotlightColor  - Spotlight color (default: "rgba(255,255,255,0.15)")
 */

import type { ReactNode } from "react"
import { useRef } from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion"

export interface SpotlightButtonProps {
  children: ReactNode
  className?: string
  spotlightSize?: number
  spotlightColor?: string
}

export function SpotlightButton({
  children,
  className = "",
  spotlightSize = 120,
  spotlightColor = "rgba(255,255,255,0.15)",
}: SpotlightButtonProps) {
  const reduce = useReducedMotion()
  const btnRef = useRef<HTMLButtonElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const background = useMotionTemplate`radial-gradient(${spotlightSize}px at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  if (reduce) {
    return (
      <button className={className}>
        {children}
      </button>
    )
  }

  return (
    <motion.button
      ref={btnRef}
      style={{ background }}
      onMouseMove={handleMouseMove}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  )
}

export default SpotlightButton
