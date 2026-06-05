"use client"

/**
 * Badge
 * A badge with a rotating conic-gradient border animation.
 *
 * @prop children     - Badge content
 * @prop className    - Additional CSS classes
 * @prop borderWidth  - Border width in pixels (default: 2)
 * @prop colors       - Array of colors for the conic gradient (default: ["#3b82f6","#8b5cf6","#ec4899","#f97316"])
 * @prop speed        - Rotation duration in seconds (default: 3)
 * @prop rounded      - Border radius value (default: "9999px")
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface BadgeProps {
  children: ReactNode
  className?: string
  borderWidth?: number
  colors?: string[]
  speed?: number
  rounded?: string
}

export function Badge({
  children,
  className = "",
  borderWidth = 2,
  colors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f97316"],
  speed = 3,
  rounded = "9999px",
}: BadgeProps) {
  const reduce = useReducedMotion()

  const gradientColors = colors.join(", ")
  const conicGradient = "conic-gradient(from 0deg, " + gradientColors + ")"

  if (reduce) {
    return (
      <div
        className={className}
        style={{
          position: "relative",
          display: "inline-flex",
          overflow: "hidden",
          borderRadius: rounded,
          padding: borderWidth,
          background: conicGradient,
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 10,
            borderRadius: "inherit",
          }}
          className="bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-100"
        >
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className={className}
      style={{
        position: "relative",
        display: "inline-flex",
        overflow: "hidden",
        borderRadius: rounded,
        padding: borderWidth,
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "200%",
          height: "200%",
          top: "-50%",
          left: "-50%",
          background: conicGradient,
        }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 10,
          borderRadius: "inherit",
        }}
        className="bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-100"
      >
        {children}
      </div>
    </div>
  )
}

export default Badge
