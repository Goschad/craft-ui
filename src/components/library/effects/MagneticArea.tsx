"use client"

/**
 * MagneticArea
 * Container that gives each child element a magnetic attraction effect
 * when the cursor moves within a given radius.
 *
 * @prop children         - Array of child elements to magnetise
 * @prop className        - Additional CSS classes for the root element
 * @prop strength         - Attraction strength multiplier (default: 0.3)
 * @prop radius           - Activation radius in pixels (default: 80)
 * @prop springStiffness  - Spring stiffness for motion (default: 200)
 * @prop springDamping    - Spring damping for motion (default: 20)
 */

import { useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface MagneticAreaProps {
  children: ReactNode[]
  className?: string
  strength?: number
  radius?: number
  springStiffness?: number
  springDamping?: number
}

interface MagneticItemProps {
  children: ReactNode
  strength: number
  radius: number
  springStiffness: number
  springDamping: number
  reduce: boolean
}

function MagneticItem({
  children,
  strength,
  radius,
  springStiffness,
  springDamping,
  reduce,
}: MagneticItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: springStiffness, damping: springDamping })
  const y = useSpring(rawY, { stiffness: springStiffness, damping: springDamping })

  useEffect(() => {
    if (reduce) return

    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dx = e.clientX - centerX
      const dy = e.clientY - centerY
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < radius) {
        rawX.set(dx * strength)
        rawY.set(dy * strength)
      } else {
        rawX.set(0)
        rawY.set(0)
      }
    }

    const handleMouseLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [reduce, strength, radius, rawX, rawY])

  return (
    <motion.div ref={ref} style={{ x, y, display: "inline-block" }}>
      {children}
    </motion.div>
  )
}

export function MagneticArea({
  children,
  className = "",
  strength = 0.3,
  radius = 80,
  springStiffness = 200,
  springDamping = 20,
}: MagneticAreaProps) {
  const reduce = useReducedMotion() ?? false

  return (
    <div className={"flex flex-wrap gap-4" + (className ? " " + className : "")}>
      {children.map((child, i) => (
        <MagneticItem
          key={i}
          strength={strength}
          radius={radius}
          springStiffness={springStiffness}
          springDamping={springDamping}
          reduce={reduce}
        >
          {child}
        </MagneticItem>
      ))}
    </div>
  )
}

export default MagneticArea
