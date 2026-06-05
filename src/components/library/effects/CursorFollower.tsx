"use client"

/**
 * CursorFollower
 * Fixed-positioned div that follows the mouse cursor with spring lag.
 *
 * @prop className   - Additional CSS classes for the root element
 * @prop size        - Diameter of the cursor follower in pixels (default: 24)
 * @prop color       - Fill or border color (default: "rgba(255,255,255,0.8)")
 * @prop lag         - Spring lag fraction: lower = tighter (default: 0.12)
 * @prop borderOnly  - Show as hollow ring instead of filled circle (default: false)
 * @prop shape       - "circle" or "square" shape (default: "circle")
 */

import { useEffect } from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"

export interface CursorFollowerProps {
  className?: string
  size?: number
  color?: string
  lag?: number
  borderOnly?: boolean
  shape?: "circle" | "square"
}

export function CursorFollower({
  className = "",
  size = 24,
  color = "rgba(255,255,255,0.8)",
  lag = 0.12,
  borderOnly = false,
  shape = "circle",
}: CursorFollowerProps) {
  const reduce = useReducedMotion()

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const cursorOpacity = useMotionValue(0)

  const springConfig = {
    stiffness: Math.round((1 / lag) * 50),
    damping: Math.round((1 / lag) * 15),
  }

  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  useEffect(() => {
    if (reduce) return

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      cursorOpacity.set(1)
    }

    const handleLeave = () => {
      cursorOpacity.set(0)
    }

    window.addEventListener("pointermove", handleMove)
    document.documentElement.addEventListener("pointerleave", handleLeave)

    return () => {
      window.removeEventListener("pointermove", handleMove)
      document.documentElement.removeEventListener("pointerleave", handleLeave)
    }
  }, [reduce, mouseX, mouseY, cursorOpacity])

  if (reduce) return null

  return (
    <motion.div
      className={className}
      style={{
        x,
        y,
        opacity: cursorOpacity,
        position: "fixed",
        top: 0,
        left: 0,
        width: size,
        height: size,
        borderRadius: shape === "circle" ? "50%" : "4px",
        background: borderOnly ? "transparent" : color,
        border: borderOnly ? "2px solid " + color : "none",
        pointerEvents: "none",
        zIndex: 9999,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  )
}

export default CursorFollower
