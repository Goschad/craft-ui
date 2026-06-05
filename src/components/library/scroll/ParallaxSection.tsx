"use client"

/**
 * ParallaxSection
 * A section wrapper whose inner content moves at a different speed than scroll,
 * creating a layered depth effect.
 * Pass a `container` ref to track that element's scroll instead of the window
 * (useful when the component lives inside a scrollable preview or modal).
 *
 * @prop children   - Content to parallax
 * @prop className  - Additional CSS classes for the outer container
 * @prop speed      - Parallax intensity: 0 = scrolls with page, 1 = nearly fixed (default: 0.5)
 * @prop direction  - "up" moves content upward on scroll; "down" moves it downward (default: "up")
 * @prop container  - Optional ref to the scrollable ancestor element
 */

import { useRef } from "react"
import type { RefObject } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface ParallaxSectionProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: "up" | "down"
  container?: RefObject<HTMLElement>
}

export function ParallaxSection({
  children,
  className = "",
  speed = 0.5,
  direction = "up",
  container,
}: ParallaxSectionProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    container: container,
    offset: ["start end", "end start"],
  })

  const range = speed * 100
  const fromVal = direction === "up" ? range + "%" : "-" + range + "%"
  const toVal = direction === "up" ? "-" + range + "%" : range + "%"

  const y = useTransform(scrollYProgress, [0, 1], [fromVal, toVal])
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 })

  return (
    <div
      ref={ref}
      className={"relative overflow-hidden" + (className ? " " + className : "")}
    >
      <motion.div style={reduce ? undefined : { y: smoothY }}>
        {children}
      </motion.div>
    </div>
  )
}

export default ParallaxSection
