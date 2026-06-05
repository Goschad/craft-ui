"use client"

/**
 * LiquidButton
 * A button with a liquid fill animation that rises from the bottom on hover.
 *
 * @prop children     - Button content
 * @prop className    - Additional CSS classes
 * @prop fillColor    - Color of the liquid fill (default: "#ffffff")
 * @prop textColor    - Text color when hovered over the fill (default: "#000000")
 * @prop borderColor  - Border color (default: "#ffffff")
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface LiquidButtonProps {
  children: ReactNode
  className?: string
  fillColor?: string
  textColor?: string
  borderColor?: string
}

export function LiquidButton({
  children,
  className = "",
  fillColor = "#ffffff",
  textColor = "#000000",
  borderColor = "#ffffff",
}: LiquidButtonProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <motion.button
        whileTap={{ scale: 0.97 }}
        className={className}
        style={{
          position: "relative",
          overflow: "hidden",
          border: "1px solid " + borderColor,
        }}
      >
        {children}
      </motion.button>
    )
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        border: "1px solid " + borderColor,
      }}
      initial="rest"
      whileHover="hover"
    >
      <motion.span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: fillColor,
          transformOrigin: "bottom center",
          zIndex: 0,
        }}
        variants={{
          rest: { scaleY: 0 },
          hover: { scaleY: 1 },
        }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      />
      <motion.span
        style={{ position: "relative", zIndex: 10 }}
        variants={{
          rest: { color: "inherit" },
          hover: { color: textColor },
        }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.span>
    </motion.button>
  )
}

export default LiquidButton
