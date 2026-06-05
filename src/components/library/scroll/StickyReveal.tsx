"use client"

/**
 * StickyReveal
 * Stacks an array of children vertically; each item animates in (fade + slide up)
 * as it enters the viewport, with a decorative accent line that scales in alongside it.
 * Pass a `viewportRoot` ref when the component lives inside a scrollable container
 * so that `whileInView` tracks that element's scroll instead of the window.
 *
 * @prop children       - Array of React nodes to reveal in sequence
 * @prop className      - Additional CSS classes for the outer container
 * @prop sectionHeight  - Minimum height (in px) allocated per item (default: 300)
 * @prop viewportRoot   - Optional ref to the scrollable ancestor (for preview boxes)
 */

import { motion, useReducedMotion } from "framer-motion"
import type { RefObject, ReactNode } from "react"

export interface StickyRevealProps {
  children: ReactNode[]
  className?: string
  sectionHeight?: number
  viewportRoot?: RefObject<Element>
}

export function StickyReveal({
  children,
  className = "",
  sectionHeight = 300,
  viewportRoot,
}: StickyRevealProps) {
  const reduce = useReducedMotion()

  return (
    <div className={"relative" + (className ? " " + className : "")}>
      {children.map((child, i) => (
        <div
          key={i}
          style={{ minHeight: sectionHeight }}
          className="flex items-center"
        >
          <div className="flex w-full items-start gap-6">
            {/* Accent line */}
            <motion.div
              className="shrink-0 w-1 rounded-full bg-white"
              style={{ height: "80px", transformOrigin: "top" }}
              initial={reduce ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
              whileInView={reduce ? undefined : { scaleY: 1, opacity: 1 }}
              viewport={{ once: false, margin: "-10% 0px", root: viewportRoot }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
            />

            {/* Content */}
            <motion.div
              className="flex-1"
              initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-10% 0px", root: viewportRoot }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.05 + 0.05 }}
            >
              {child}
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StickyReveal
