"use client"

/**
 * GlassCard
 * A frosted-glass card with hover scale animation. Works best on dark backgrounds.
 *
 * @prop children        - Content rendered inside the card
 * @prop className       - Additional CSS classes for the root element
 * @prop blur            - Backdrop blur in px (default: 12)
 * @prop bgOpacity       - Background white opacity (default: 0.08)
 * @prop borderOpacity   - Border white opacity (default: 0.15)
 * @prop glowColor       - Inner glow color (default: "rgba(255,255,255,0.05)")
 * @prop hoverScale      - Scale factor on hover (default: 1.02)
 */

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface GlassCardProps {
  children: ReactNode
  className?: string
  blur?: number
  bgOpacity?: number
  borderOpacity?: number
  glowColor?: string
  hoverScale?: number
}

export function GlassCard({
  children,
  className = "",
  blur = 12,
  bgOpacity = 0.08,
  borderOpacity = 0.15,
  glowColor = "rgba(255,255,255,0.05)",
  hoverScale = 1.02,
}: GlassCardProps) {
  const reduce = useReducedMotion()

  const style = {
    backdropFilter: "blur(" + blur + "px)",
    WebkitBackdropFilter: "blur(" + blur + "px)",
    background: "rgba(255,255,255," + bgOpacity + ")",
    border: "1px solid rgba(255,255,255," + borderOpacity + ")",
    borderRadius: "16px",
    boxShadow:
      "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 " + glowColor,
  }

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      style={style}
      whileHover={{ scale: hoverScale }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard
