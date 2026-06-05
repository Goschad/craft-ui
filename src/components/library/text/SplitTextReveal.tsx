"use client"

/**
 * SplitTextReveal
 * Splits text into words and animates each one up from a clipped overflow on mount.
 *
 * @prop children   - Text content to split and animate
 * @prop className  - Additional CSS classes for the wrapper
 * @prop stagger    - Delay between each word (default: 0.06)
 * @prop duration   - Animation duration per word (default: 0.65)
 * @prop delay      - Initial delay before the first word (default: 0)
 * @prop ease       - Custom cubic-bezier ease array (default: [0.23, 1, 0.32, 1])
 */

import { motion, useReducedMotion } from "framer-motion"

export interface SplitTextRevealProps {
  children: string
  className?: string
  stagger?: number
  duration?: number
  delay?: number
  ease?: number[]
}

export function SplitTextReveal({
  children,
  className = "",
  stagger = 0.06,
  duration = 0.65,
  delay = 0,
  ease = [0.23, 1, 0.32, 1],
}: SplitTextRevealProps) {
  const reduce = useReducedMotion()
  const words = children.split(" ")

  return (
    <span
      aria-label={children}
      className={className}
      style={{ display: "inline" }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", marginRight: "0.25em" }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%", opacity: 0 }}
            animate={reduce ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration,
                    delay: delay + i * stagger,
                    ease,
                  }
            }
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default SplitTextReveal
