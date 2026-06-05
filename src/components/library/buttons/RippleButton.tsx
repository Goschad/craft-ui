"use client"

/**
 * RippleButton
 * A button that spawns expanding ripple animations from the click position.
 *
 * @prop children        - Button content
 * @prop className       - Additional CSS classes
 * @prop rippleColor     - Color of the ripple (default: "rgba(255,255,255,0.3)")
 * @prop rippleDuration  - Ripple animation duration in ms (default: 600)
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface RippleButtonProps {
  children: ReactNode
  className?: string
  rippleColor?: string
  rippleDuration?: number
}

interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

let rippleId = 0

export function RippleButton({
  children,
  className = "",
  rippleColor = "rgba(255,255,255,0.3)",
  rippleDuration = 600,
}: RippleButtonProps) {
  const reduce = useReducedMotion()
  const [ripples, setRipples] = useState<Ripple[]>([])

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.max(rect.width, rect.height) * 2
    const id = ++rippleId
    setRipples((prev) => [...prev, { id, x, y, size }])
  }

  function removeRipple(id: number) {
    setRipples((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <motion.button
      className={className}
      style={{ position: "relative", overflow: "hidden" }}
      whileTap={{ scale: 0.97 }}
      onClick={handleClick}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          style={{
            position: "absolute",
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
            borderRadius: "50%",
            background: rippleColor,
            pointerEvents: "none",
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: rippleDuration / 1000, ease: "linear" }}
          onAnimationComplete={() => removeRipple(ripple.id)}
        />
      ))}
    </motion.button>
  )
}

export default RippleButton
