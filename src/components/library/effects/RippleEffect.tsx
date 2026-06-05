"use client"

/**
 * RippleEffect
 * Container that generates material-style ripple animations on click.
 *
 * @prop children       - Content rendered inside the ripple container
 * @prop className      - Additional CSS classes for the root element
 * @prop color          - Ripple fill color (default: "rgba(255,255,255,0.3)")
 * @prop duration       - Ripple animation duration in milliseconds (default: 600)
 * @prop maxRippleSize  - Maximum ripple diameter cap in pixels (default: 120)
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface RippleEffectProps {
  children?: ReactNode
  className?: string
  color?: string
  duration?: number
  maxRippleSize?: number
}

interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

export function RippleEffect({
  children,
  className = "",
  color = "rgba(255,255,255,0.3)",
  duration = 600,
  maxRippleSize = 120,
}: RippleEffectProps) {
  const reduce = useReducedMotion()
  const [ripples, setRipples] = useState<Ripple[]>([])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.min(Math.max(rect.width, rect.height) * 1.5, maxRippleSize * 2)
    const newRipple: Ripple = { id: Date.now(), x, y, size }
    setRipples((prev) => [...prev, newRipple])
  }

  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div
      className={"relative overflow-hidden" + (className ? " " + className : "")}
      onClick={handleClick}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
            borderRadius: "50%",
            position: "absolute",
            pointerEvents: "none",
            background: color,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: duration / 1000, ease: "easeOut" }}
          onAnimationComplete={() => removeRipple(ripple.id)}
        />
      ))}
    </div>
  )
}

export default RippleEffect
