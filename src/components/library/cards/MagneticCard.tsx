"use client"

/**
 * MagneticCard
 * A card that follows the mouse with a magnetic pull effect and subtle 3D rotation.
 *
 * @prop children         - Content rendered inside the card
 * @prop className        - Additional CSS classes for the root element
 * @prop strength         - Magnetic pull strength (default: 0.15)
 * @prop springStiffness  - Spring stiffness (default: 150)
 * @prop springDamping    - Spring damping (default: 25)
 */

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface MagneticCardProps {
  children: ReactNode
  className?: string
  strength?: number
  springStiffness?: number
  springDamping?: number
}

export function MagneticCard({
  children,
  className = "",
  strength = 0.15,
  springStiffness = 150,
  springDamping = 25,
}: MagneticCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const springConfig = { stiffness: springStiffness, damping: springDamping }

  const x = useSpring(rawX, springConfig)
  const y = useSpring(rawY, springConfig)
  const rotateX = useSpring(
    useTransform(rawY, [-100, 100], [3, -3]),
    springConfig
  )
  const rotateY = useSpring(
    useTransform(rawX, [-100, 100], [-3, 3]),
    springConfig
  )

  if (reduce) {
    return (
      <div className={className}>
        {children}
      </div>
    )
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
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

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  )
}

export default MagneticCard
