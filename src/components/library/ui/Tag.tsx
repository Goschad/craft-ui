"use client"

/**
 * Tag
 * A chip/tag component with animated entry and removal, supporting color tints and variants.
 *
 * @prop children   - Tag label content
 * @prop onRemove   - Optional callback to remove the tag; renders an × button when provided
 * @prop className  - Additional CSS classes
 * @prop color      - Optional hex color used as a tint for background, border, and text
 * @prop variant    - Visual style: "solid" (default) or "outline"
 */

import type { ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface TagProps {
  children: ReactNode
  onRemove?: () => void
  className?: string
  color?: string
  variant?: "solid" | "outline"
}

export function Tag({
  children,
  onRemove,
  className = "",
  color,
  variant = "solid",
}: TagProps) {
  const reduce = useReducedMotion()

  const baseClass =
    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium "

  const variantClass =
    variant === "outline"
      ? "bg-transparent text-zinc-400 border border-zinc-700"
      : "bg-zinc-800 text-zinc-200 border border-zinc-700"

  const colorStyle = color
    ? {
        background: color + "20",
        border: "1px solid " + color + "40",
        color: color,
      }
    : {}

  const initial = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }
  const animate = reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }
  const exit = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, x: -8 }

  return (
    <motion.div
      layout
      initial={initial}
      animate={animate}
      exit={exit}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className={baseClass + variantClass + " " + className}
      style={colorStyle}
    >
      <span>{children}</span>
      {onRemove && (
        <motion.span
          whileHover={{ scale: 1.2 }}
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          style={{ cursor: "pointer", opacity: 0.6, lineHeight: 1 }}
          className="hover:opacity-100 transition-opacity select-none"
          aria-label="Remove tag"
        >
          ×
        </motion.span>
      )}
    </motion.div>
  )
}

export interface TagGroupProps {
  children: ReactNode
  className?: string
}

export function TagGroup({ children, className = "" }: TagGroupProps) {
  return (
    <div className={"flex flex-wrap gap-2 " + className}>
      <AnimatePresence>{children}</AnimatePresence>
    </div>
  )
}

export default Tag
