"use client"

/**
 * GradientText
 * Renders text with an animated shifting gradient fill.
 *
 * @prop children   - Text or inline content
 * @prop className  - Additional CSS classes
 * @prop colors     - Gradient color stops
 * @prop speed      - Seconds per full gradient cycle (default: 4)
 * @prop animate    - Whether to animate the gradient (default: true)
 * @prop direction  - Gradient direction: "left" | "right" | "diagonal" (default: "right")
 */

import type { ReactNode } from "react"
import { useReducedMotion } from "framer-motion"

export interface GradientTextProps {
  children: ReactNode
  className?: string
  colors?: string[]
  speed?: number
  animate?: boolean
  direction?: "left" | "right" | "diagonal"
}

const DEFAULT_COLORS = ["#38bdf8", "#818cf8", "#a78bfa", "#f472b6"]

const DIRECTION_MAP: Record<string, string> = {
  right: "90deg",
  left: "270deg",
  diagonal: "135deg",
}

export function GradientText({
  children,
  className = "",
  colors = DEFAULT_COLORS,
  speed = 4,
  animate = true,
  direction = "right",
}: GradientTextProps) {
  const reduce = useReducedMotion()

  const deg = DIRECTION_MAP[direction] || "90deg"
  const gradientStops = colors.join(", ")
  const gradient = "linear-gradient(" + deg + ", " + gradientStops + ")"

  const shouldAnimate = animate && !reduce

  const keyframesCSS = "@keyframes gradient-shift { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }"

  const style: React.CSSProperties = {
    background: gradient,
    backgroundSize: "200% auto",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "inline-block",
  }

  if (shouldAnimate) {
    style.animation = "gradient-shift " + speed + "s linear infinite"
  }

  return (
    <>
      {shouldAnimate && (
        <style dangerouslySetInnerHTML={{ __html: keyframesCSS }} />
      )}
      <span className={className} style={style}>
        {children}
      </span>
    </>
  )
}

export default GradientText
