"use client"

/**
 * LoadingSpinner
 * SVG spinner in three variants: arc (default), dots, and pulse.
 *
 * @prop variant    - "arc" | "dots" | "pulse" (default: "arc")
 * @prop size       - Diameter in px (default: 32)
 * @prop color      - Stroke/fill color (default: "#ffffff")
 * @prop className  - Additional CSS classes
 */

import { motion, useReducedMotion } from "framer-motion"

export interface LoadingSpinnerProps {
  variant?: "arc" | "dots" | "pulse"
  size?: number
  color?: string
  className?: string
}

export function LoadingSpinner({
  variant = "arc",
  size = 32,
  color = "#ffffff",
  className = "",
}: LoadingSpinnerProps) {
  const reduce = useReducedMotion()
  const r = size * 0.38
  const cx = size / 2
  const circumference = 2 * Math.PI * r
  const dash = circumference * 0.72

  if (variant === "dots") {
    const count = 8
    return (
      <div
        className={className}
        style={{ position: "relative", width: size, height: size }}
        aria-label="Loading"
        role="status"
      >
        {Array.from({ length: count }).map((_, i) => {
          const angle = (i / count) * 360
          const rad = (angle * Math.PI) / 180
          const x = cx + r * Math.sin(rad) - 2
          const y = cx - r * Math.cos(rad) - 2
          return (
            <motion.div
              key={i}
              style={{ position: "absolute", left: x, top: y, width: 4, height: 4, borderRadius: "50%", background: color }}
              animate={{ opacity: [1, 0.08] }}
              transition={{
                duration: reduce ? 0 : 0.85,
                repeat: Infinity,
                delay: (i / count) * 0.85,
                ease: "linear",
              }}
            />
          )
        })}
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <motion.div
        className={className}
        style={{ width: size, height: size, borderRadius: "50%", background: color }}
        animate={reduce ? { opacity: [1, 0.2] } : { scale: [1, 1.45, 1], opacity: [0.8, 0.15, 0.8] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Loading"
        role="status"
      />
    )
  }

  return (
    <motion.svg
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      animate={reduce ? {} : { rotate: 360 }}
      transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
      aria-label="Loading"
      role="status"
    >
      <circle cx={cx} cy={cx} r={r} stroke={color + "25"} strokeWidth={size * 0.1} />
      <circle
        cx={cx}
        cy={cx}
        r={r}
        stroke={color}
        strokeWidth={size * 0.1}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference - dash}`}
        style={{ transformOrigin: "center" }}
      />
    </motion.svg>
  )
}

export default LoadingSpinner
