"use client"

/**
 * GradientMesh
 * Smooth, continuously morphing multi-color gradient background.
 * Uses animated background-position on a multi-stop gradient for a clean mesh effect.
 *
 * @prop className  - Additional CSS classes for the root element
 * @prop children   - Content rendered above the gradient
 * @prop colors     - Array of gradient stop colors (default: 4 vivid colors)
 * @prop speed      - Animation cycle duration in seconds (default: 8)
 * @prop blur       - Internal blur amount in pixels (default: 80)
 */

import { useId } from "react"
import { useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface GradientMeshProps {
  className?: string
  children?: ReactNode
  colors?: string[]
  speed?: number
  blur?: number
}

const DEFAULT_COLORS = ["#6d28d9", "#0369a1", "#be185d", "#0d9488"]

export function GradientMesh({
  className = "",
  children,
  colors = DEFAULT_COLORS,
  speed = 8,
  blur = 80,
}: GradientMeshProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const animId = "gradient-mesh-" + uid

  const gradientStops = colors.join(", ")
  const keyframesCSS =
    "@keyframes " +
    animId +
    " { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }"

  return (
    <div
      className={"relative overflow-hidden bg-[#09090b]" + (className ? " " + className : "")}
    >
      {!reduce && <style>{keyframesCSS}</style>}

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, " + gradientStops + ")",
          backgroundSize: reduce ? "100% 100%" : "400% 400%",
          animation: reduce ? "none" : animId + " " + speed + "s ease infinite",
          filter: "blur(" + blur + "px)",
          transform: "scale(1.1)",
          opacity: 0.85,
        }}
      />

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default GradientMesh
