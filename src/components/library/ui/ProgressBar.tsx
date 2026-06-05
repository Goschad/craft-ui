"use client"

/**
 * ProgressBar
 * An animated progress bar with an optional shimmer overlay.
 *
 * @prop value        - Progress value from 0 to 100
 * @prop className    - Additional CSS classes
 * @prop color        - Fill color (default: "#ffffff")
 * @prop height       - Bar height in pixels (default: 6)
 * @prop showShimmer  - Whether to show the shimmer overlay (default: true)
 * @prop label        - Optional label text displayed above the bar
 * @prop animated     - Whether to animate the fill (default: true)
 */

import { motion, useReducedMotion } from "framer-motion"

export interface ProgressBarProps {
  value: number
  className?: string
  color?: string
  height?: number
  showShimmer?: boolean
  label?: string
  animated?: boolean
}

export function ProgressBar({
  value,
  className = "",
  color = "#ffffff",
  height = 6,
  showShimmer = true,
  label,
  animated = true,
}: ProgressBarProps) {
  const reduce = useReducedMotion()

  const clampedValue = Math.min(100, Math.max(0, value))
  const transitionDuration = reduce || !animated ? 0 : 1.2

  return (
    <div className={className} style={{ width: "100%" }}>
      {label && (
        <div
          style={{ marginBottom: 6, display: "flex", justifyContent: "space-between" }}
          className="text-xs text-zinc-400"
        >
          <span>{label}</span>
          <span>{clampedValue + "%"}</span>
        </div>
      )}
      <div
        style={{
          position: "relative",
          height: height,
          borderRadius: 9999,
          overflow: "hidden",
        }}
        className="bg-zinc-800"
      >
        <motion.div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            background: color,
            borderRadius: "inherit",
            transformOrigin: "left",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: clampedValue / 100 }}
          transition={{
            duration: transitionDuration,
            ease: [0.23, 1, 0.32, 1],
          }}
        />
        {showShimmer && !reduce && (
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
            }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "linear",
              delay: 0.3,
            }}
          />
        )}
      </div>
    </div>
  )
}

export default ProgressBar
