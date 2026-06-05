"use client"

/**
 * Callout
 * An info/warning/error/success callout box with a variant-specific icon and tinted background.
 *
 * @prop variant    - "info" | "warning" | "error" | "success" (default: "info")
 * @prop title      - Optional bold title line
 * @prop children   - Callout body content
 * @prop className  - Additional CSS classes
 * @prop icon       - Custom icon element (uses a default variant icon if omitted)
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export type CalloutVariant = "info" | "warning" | "error" | "success"

export interface CalloutProps {
  variant?: CalloutVariant
  title?: string
  children: ReactNode
  className?: string
  icon?: ReactNode
}

const STYLES: Record<CalloutVariant, { bg: string; border: string; icon: string; title: string }> = {
  info:    { bg: "rgba(96,165,250,0.05)",  border: "rgba(96,165,250,0.18)",  icon: "#60a5fa", title: "#93c5fd" },
  warning: { bg: "rgba(234,179,8,0.05)",   border: "rgba(234,179,8,0.18)",   icon: "#eab308", title: "#fde047" },
  error:   { bg: "rgba(239,68,68,0.05)",   border: "rgba(239,68,68,0.18)",   icon: "#ef4444", title: "#fca5a5" },
  success: { bg: "rgba(34,197,94,0.05)",   border: "rgba(34,197,94,0.18)",   icon: "#22c55e", title: "#86efac" },
}

const ICONS: Record<CalloutVariant, ReactNode> = {
  info: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 6.5v3.5M7 4.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 2L12.5 12H1.5L7 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M7 6v3M7 10.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  error: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.5 4.5l5 5M9.5 4.5l-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  success: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.5 7l2 2.5L9.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export function Callout({
  variant = "info",
  title,
  children,
  className = "",
  icon,
}: CalloutProps) {
  const reduce = useReducedMotion()
  const s = STYLES[variant]

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: 8,
        padding: "12px 14px",
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
      }}
    >
      <span style={{ flexShrink: 0, color: s.icon, marginTop: 1 }}>
        {icon ?? ICONS[variant]}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <p style={{ fontSize: 13, fontWeight: 600, color: s.title, margin: "0 0 3px" }}>{title}</p>
        )}
        <div style={{ fontSize: 13, color: "#71717a", lineHeight: 1.6 }}>{children}</div>
      </div>
    </motion.div>
  )
}

export default Callout
