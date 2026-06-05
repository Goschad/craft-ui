"use client"

/**
 * SuccessState
 * An animated success indicator with a checkmark path draw animation.
 *
 * @prop title       - Heading text (default: "All done!")
 * @prop description - Supporting description
 * @prop action      - Optional action element
 * @prop className   - Additional CSS classes
 * @prop size        - Icon circle diameter in px (default: 56)
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface SuccessStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
  size?: number
}

export function SuccessState({
  title = "All done!",
  description = "Your changes have been saved successfully.",
  action,
  className = "",
  size = 56,
}: SuccessStateProps) {
  const reduce = useReducedMotion()
  const s = size * 0.6
  const check = `M ${s * 0.22} ${s * 0.5} L ${s * 0.44} ${s * 0.72} L ${s * 0.78} ${s * 0.3}`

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
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: "rgba(34,197,94,0.10)",
          border: "1.5px solid rgba(34,197,94,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
          <motion.path
            d={check}
            stroke="#22c55e"
            strokeWidth={s * 0.075}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          />
        </svg>
      </motion.div>

      <motion.div
        initial={reduce ? {} : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: reduce ? 0 : 0.3, ease: [0.23, 1, 0.32, 1] }}
        style={{ display: "flex", flexDirection: "column", gap: 6 }}
      >
        <p style={{ fontSize: 16, fontWeight: 600, color: "#f4f4f5", margin: 0 }}>{title}</p>
        <p style={{ fontSize: 13, color: "#52525b", margin: 0, maxWidth: 280, lineHeight: 1.55 }}>{description}</p>
      </motion.div>

      {action && (
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduce ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        >
          {action}
        </motion.div>
      )}
    </div>
  )
}

export default SuccessState
