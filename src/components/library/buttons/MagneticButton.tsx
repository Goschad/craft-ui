"use client"

/**
 * MagneticButton
 * A button that follows the cursor with a spring-based magnetic pull effect.
 *
 * @prop children         - Button content
 * @prop className        - Additional CSS classes
 * @prop strength         - Magnetic pull strength multiplier (default: 0.3)
 * @prop springStiffness  - Spring stiffness (default: 200)
 * @prop springDamping    - Spring damping (default: 20)
 */

import type { ReactNode } from "react"
import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  springStiffness?: number
  springDamping?: number
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.3,
  springStiffness = 200,
  springDamping = 20,
}: MagneticButtonProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: springStiffness, damping: springDamping })
  const y = useSpring(rawY, { stiffness: springStiffness, damping: springDamping })

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    rawX.set((e.clientX - cx) * strength)
    rawY.set((e.clientY - cy) * strength)
  }

  function handleMouseLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  if (reduce) {
    return (
      <button className={className}>
        {children}
      </button>
    )
  }

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  )
}

export default MagneticButton
