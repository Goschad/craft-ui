"use client"

/**
 * ScrollProgress
 * A progress bar that tracks how far the user has scrolled.
 * Fixed to the viewport by default; pass a `container` ref to pin it to any
 * scrollable element instead (e.g. a preview box, a modal, a drawer).
 *
 * @prop className  - Additional CSS classes for the bar element
 * @prop color      - Bar fill color (default: "#ffffff")
 * @prop height     - Bar height in pixels (default: 3)
 * @prop zIndex     - CSS z-index (default: 50)
 * @prop position   - "top" or "bottom" of the viewport / container (default: "top")
 * @prop container  - Optional ref to a scrollable element. When provided the bar
 *                    switches to sticky positioning and tracks that element's scroll.
 */

import type { RefObject } from "react"
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion"

export interface ScrollProgressProps {
  className?: string
  color?: string
  height?: number
  zIndex?: number
  position?: "top" | "bottom"
  container?: RefObject<HTMLElement>
}

export function ScrollProgress({
  className = "",
  color = "#ffffff",
  height = 3,
  zIndex = 50,
  position = "top",
  container,
}: ScrollProgressProps) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll(container ? { container } : undefined)
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  return (
    <motion.div
      className={className}
      style={{
        position: container ? "sticky" : "fixed",
        left: 0,
        right: 0,
        [position]: 0,
        height,
        background: color,
        zIndex,
        transformOrigin: "left",
        scaleX: reduce ? scrollYProgress : scaleX,
      }}
    />
  )
}

export default ScrollProgress
