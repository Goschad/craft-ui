"use client"

/**
 * LoadingDots
 * Three dots with a staggered bounce animation.
 *
 * @prop size       - Dot diameter in px (default: 6)
 * @prop color      - Dot color (default: "#ffffff")
 * @prop gap        - Gap between dots in px (default: 5)
 * @prop className  - Additional CSS classes
 */

import { motion, useReducedMotion } from "framer-motion"

export interface LoadingDotsProps {
  size?: number
  color?: string
  gap?: number
  className?: string
}

export function LoadingDots({
  size = 6,
  color = "#ffffff",
  gap = 5,
  className = "",
}: LoadingDotsProps) {
  const reduce = useReducedMotion()

  return (
    <div
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap }}
      aria-label="Loading"
      role="status"
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          style={{ width: size, height: size, borderRadius: "50%", background: color }}
          animate={
            reduce
              ? { opacity: [0.5, 1, 0.5] }
              : { y: [0, -(size * 1.5), 0], opacity: [0.4, 1, 0.4] }
          }
          transition={{
            duration: reduce ? 1.4 : 0.65,
            repeat: Infinity,
            delay: i * 0.13,
            ease: reduce ? "linear" : [0.4, 0, 0.6, 1],
          }}
        />
      ))}
    </div>
  )
}

export default LoadingDots
