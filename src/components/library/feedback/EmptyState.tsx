"use client"

/**
 * EmptyState
 * A centered empty state with a subtle float animation on the icon.
 *
 * @prop icon        - Custom icon element (uses a default if omitted)
 * @prop title       - Heading text (default: "Nothing here yet")
 * @prop description - Supporting description text
 * @prop action      - Optional action element (e.g. a button)
 * @prop className   - Additional CSS classes
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface EmptyStateProps {
  icon?: ReactNode
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({
  icon,
  title = "Nothing here yet",
  description = "Get started by creating your first item.",
  action,
  className = "",
}: EmptyStateProps) {
  const reduce = useReducedMotion()

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "52px 24px",
        textAlign: "center",
        gap: 16,
      }}
    >
      <motion.div
        animate={reduce ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          background: "#0c0c0e",
          border: "1px solid #1c1c1f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#2e2e32",
        }}
      >
        {icon ?? (
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="3" y="3" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 7v8M7 11h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </motion.div>

      <motion.div
        initial={reduce ? {} : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: reduce ? 0 : 0.1, ease: [0.23, 1, 0.32, 1] }}
        style={{ display: "flex", flexDirection: "column", gap: 6 }}
      >
        <p style={{ fontSize: 15, fontWeight: 600, color: "#f4f4f5", margin: 0 }}>{title}</p>
        <p style={{ fontSize: 13, color: "#52525b", margin: 0, maxWidth: 280, lineHeight: 1.55 }}>{description}</p>
      </motion.div>

      {action && (
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduce ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          {action}
        </motion.div>
      )}
    </div>
  )
}

export default EmptyState
