"use client"

/**
 * RevealOnScroll
 * Splits text into words and reveals them with a staggered slide-up animation on scroll.
 * Pass a `viewportRoot` ref when the component lives inside a scrollable container
 * (e.g. a preview box) so useInView tracks that element instead of the window.
 *
 * @prop children      - The text content to reveal (string)
 * @prop className     - Additional CSS classes for the wrapper
 * @prop stagger       - Delay between each word animation (default: 0.08)
 * @prop duration      - Animation duration per word (default: 0.6)
 * @prop once          - Whether to animate only once (default: true)
 * @prop threshold     - Viewport amount before triggering (default: 0.3)
 * @prop viewportRoot  - Optional ref to a scrollable ancestor element
 */

import type { RefObject } from "react"
import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

export interface RevealOnScrollProps {
  children: string
  className?: string
  stagger?: number
  duration?: number
  once?: boolean
  threshold?: number
  viewportRoot?: RefObject<Element>
}

interface WordProps {
  word: string
  index: number
  stagger: number
  duration: number
  once: boolean
  threshold: number
  viewportRoot?: RefObject<Element>
  reduce: boolean | null
}

function Word({
  word,
  index,
  stagger,
  duration,
  once,
  threshold,
  viewportRoot,
  reduce,
}: WordProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const isInView = useInView(ref, {
    root: viewportRoot,
    amount: threshold,
    once,
  })

  return (
    <span
      ref={ref}
      style={{
        display: "inline-block",
        overflow: "hidden",
        marginRight: "0.25em",
      }}
    >
      <motion.span
        style={{ display: "inline-block" }}
        animate={
          reduce
            ? { y: 0, opacity: 1 }
            : {
                y: isInView ? 0 : "110%",
                opacity: isInView ? 1 : 0,
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration,
                delay: index * stagger,
                ease: [0.23, 1, 0.32, 1],
              }
        }
      >
        {word}
      </motion.span>
    </span>
  )
}

export function RevealOnScroll({
  children,
  className = "",
  stagger = 0.08,
  duration = 0.6,
  once = true,
  threshold = 0.3,
  viewportRoot,
}: RevealOnScrollProps) {
  const reduce = useReducedMotion()
  const words = children.split(" ")

  return (
    <span aria-label={children} className={className} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <Word
          key={i}
          word={word}
          index={i}
          stagger={stagger}
          duration={duration}
          once={once}
          threshold={threshold}
          viewportRoot={viewportRoot}
          reduce={reduce}
        />
      ))}
    </span>
  )
}

export default RevealOnScroll
