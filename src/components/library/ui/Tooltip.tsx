"use client"

/**
 * Tooltip
 * A tooltip with smooth spring animation that appears after a configurable delay.
 *
 * @prop children   - The trigger element
 * @prop content    - Tooltip content to display
 * @prop side       - Which side to show the tooltip on (default: "top")
 * @prop delay      - Delay before showing in milliseconds (default: 300)
 * @prop className  - Additional CSS classes for the wrapper
 */

import type { ReactNode } from "react"
import { useState, useRef } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface TooltipProps {
  children: ReactNode
  content: ReactNode
  side?: "top" | "bottom" | "left" | "right"
  delay?: number
  className?: string
}

export function Tooltip({
  children,
  content,
  side = "top",
  delay = 300,
  className = "",
}: TooltipProps) {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()

  function handleMouseEnter() {
    timeoutRef.current = setTimeout(() => setVisible(true), delay)
  }

  function handleMouseLeave() {
    clearTimeout(timeoutRef.current)
    setVisible(false)
  }

  const positionStyle: React.CSSProperties = (() => {
    if (side === "top") return { bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" }
    if (side === "bottom") return { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" }
    if (side === "left") return { right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" }
    return { left: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" }
  })()

  const initialMotion = (() => {
    if (reduce) return { opacity: 0 }
    if (side === "top") return { opacity: 0, y: 4 }
    if (side === "bottom") return { opacity: 0, y: -4 }
    if (side === "left") return { opacity: 0, x: 4 }
    return { opacity: 0, x: -4 }
  })()

  const animateMotion = (() => {
    if (side === "left" || side === "right") return { opacity: 1, x: 0 }
    return { opacity: 1, y: 0 }
  })()

  const arrowStyle: React.CSSProperties = (() => {
    const base: React.CSSProperties = {
      position: "absolute",
      width: 6,
      height: 6,
      backgroundColor: "#27272a",
      border: "1px solid #3f3f46",
      borderRight: "none",
      borderBottom: "none",
    }
    if (side === "top") return { ...base, bottom: -4, left: "50%", transform: "translateX(-50%) rotate(225deg)" }
    if (side === "bottom") return { ...base, top: -4, left: "50%", transform: "translateX(-50%) rotate(45deg)" }
    if (side === "left") return { ...base, right: -4, top: "50%", transform: "translateY(-50%) rotate(135deg)" }
    return { ...base, left: -4, top: "50%", transform: "translateY(-50%) rotate(315deg)" }
  })()

  return (
    <div
      className={className}
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            role="tooltip"
            style={{
              position: "absolute",
              zIndex: 50,
              ...positionStyle,
            }}
            initial={initialMotion}
            animate={animateMotion}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <div
              style={{ position: "relative" }}
              className="bg-zinc-800 border border-zinc-700 text-zinc-100 text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap"
            >
              {content}
              <div style={arrowStyle} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Tooltip
