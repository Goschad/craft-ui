"use client"

/**
 * Kbd
 * A semantic keyboard key element with a physical press-down effect on tap.
 *
 * @prop children   - Key label content
 * @prop className  - Additional CSS classes
 * @prop size       - Key size variant: "sm" | "md" | "lg" (default: "md")
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface KbdProps {
  children: ReactNode
  className?: string
  size?: "sm" | "md" | "lg"
}

const SIZE_CLASSES = {
  sm: "px-1.5 py-0.5 text-[10px] rounded-[4px]",
  md: "px-2 py-1 text-xs rounded-[5px]",
  lg: "px-3 py-1.5 text-sm rounded-[6px]",
}

export function Kbd({
  children,
  className = "",
  size = "md",
}: KbdProps) {
  const reduce = useReducedMotion()
  const [pressed, setPressed] = useState(false)

  const sizeClass = SIZE_CLASSES[size]
  const baseClass = "bg-zinc-900 text-zinc-200 border border-zinc-700 font-mono inline-flex items-center justify-center select-none"

  const boxShadow = pressed
    ? "0 0 0 0 transparent"
    : "0 2px 0 0 #27272a, 0 3px 0 0 #18181b"

  if (reduce) {
    return (
      <kbd
        className={baseClass + " " + sizeClass + (className ? " " + className : "")}
        style={{
          boxShadow: "0 2px 0 0 #27272a, 0 3px 0 0 #18181b",
        }}
      >
        {children}
      </kbd>
    )
  }

  return (
    <motion.kbd
      className={baseClass + " " + sizeClass + (className ? " " + className : "")}
      style={{
        boxShadow,
        transition: "box-shadow 0.1s ease",
      }}
      whileTap={{ y: 2 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
    >
      {children}
    </motion.kbd>
  )
}

export default Kbd
