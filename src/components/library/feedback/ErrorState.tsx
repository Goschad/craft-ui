"use client"

/**
 * ErrorState
 * An error indicator with a path-draw X animation and shake on mount.
 *
 * @prop title       - Heading text (default: "Something went wrong")
 * @prop description - Supporting description
 * @prop action      - Optional action element (e.g. a retry button)
 * @prop className   - Additional CSS classes
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface ErrorStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  action,
  className = "",
}: ErrorStateProps) {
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
        gap: 20,
      }}
    >
      <motion.div
        initial={reduce ? {} : { scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
      >
        <motion.div
          animate={reduce ? {} : { x: [0, -5, 5, -4, 4, -2, 2, 0] }}
          transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "rgba(239,68,68,0.10)",
            border: "1.5px solid rgba(239,68,68,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <motion.path
              d="M5 5l12 12M17 5L5 17"
              stroke="#ef4444"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={reduce ? { duration: 0 } : { duration: 0.3, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            />
          </svg>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? {} : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: reduce ? 0 : 0.4, ease: [0.23, 1, 0.32, 1] }}
        style={{ display: "flex", flexDirection: "column", gap: 6 }}
      >
        <p style={{ fontSize: 16, fontWeight: 600, color: "#f4f4f5", margin: 0 }}>{title}</p>
        <p style={{ fontSize: 13, color: "#52525b", margin: 0, maxWidth: 280, lineHeight: 1.55 }}>{description}</p>
      </motion.div>

      {action && (
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduce ? 0 : 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          {action}
        </motion.div>
      )}
    </div>
  )
}

export default ErrorState
