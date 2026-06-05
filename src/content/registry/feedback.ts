import type { ComponentMeta } from "@/types/component"

const SKELETON_CODE = `"use client"

import { motion, useReducedMotion } from "framer-motion"

export interface SkeletonProps {
  variant?: "text" | "card" | "avatar" | "custom"
  width?: number | string
  height?: number | string
  rounded?: number | string
  className?: string
  lines?: number
}

function Shimmer() {
  return (
    <motion.div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)", backgroundSize: "200% 100%" }}
      animate={{ backgroundPositionX: ["200%", "-200%"] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
    />
  )
}

const BASE: React.CSSProperties = { background: "#141416", position: "relative", overflow: "hidden" }

export function Skeleton({ variant = "text", width, height, rounded, className = "", lines = 3 }: SkeletonProps) {
  const reduce = useReducedMotion()
  if (variant === "card") {
    return (
      <div className={className} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ ...BASE, height: 148, borderRadius: 10, width: width ?? "100%" }}>{!reduce && <Shimmer />}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ ...BASE, height: 14, borderRadius: 4, width: "55%" }}>{!reduce && <Shimmer />}</div>
          <div style={{ ...BASE, height: 12, borderRadius: 4, width: "80%" }}>{!reduce && <Shimmer />}</div>
          <div style={{ ...BASE, height: 12, borderRadius: 4, width: "40%" }}>{!reduce && <Shimmer />}</div>
        </div>
      </div>
    )
  }
  if (variant === "avatar") {
    return (
      <div className={className} style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ ...BASE, width: height ?? 40, height: height ?? 40, borderRadius: "50%", flexShrink: 0 }}>{!reduce && <Shimmer />}</div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ ...BASE, height: 13, borderRadius: 4, width: "45%" }}>{!reduce && <Shimmer />}</div>
          <div style={{ ...BASE, height: 11, borderRadius: 4, width: "65%" }}>{!reduce && <Shimmer />}</div>
        </div>
      </div>
    )
  }
  if (variant === "custom") {
    return (
      <div className={className} style={{ ...BASE, width: width ?? "100%", height: height ?? 16, borderRadius: rounded ?? 4 }}>
        {!reduce && <Shimmer />}
      </div>
    )
  }
  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} style={{ ...BASE, height: 13, borderRadius: 4, width: i === lines - 1 ? "55%" : "100%" }}>
          {!reduce && <Shimmer />}
        </div>
      ))}
    </div>
  )
}

export default Skeleton`

const LOADING_DOTS_CODE = `"use client"

import { motion, useReducedMotion } from "framer-motion"

export interface LoadingDotsProps {
  size?: number
  color?: string
  gap?: number
  className?: string
}

export function LoadingDots({ size = 6, color = "#ffffff", gap = 5, className = "" }: LoadingDotsProps) {
  const reduce = useReducedMotion()
  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap }} aria-label="Loading" role="status">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          style={{ width: size, height: size, borderRadius: "50%", background: color }}
          animate={reduce ? { opacity: [0.5, 1, 0.5] } : { y: [0, -(size * 1.5), 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: reduce ? 1.4 : 0.65, repeat: Infinity, delay: i * 0.13, ease: reduce ? "linear" : [0.4, 0, 0.6, 1] }}
        />
      ))}
    </div>
  )
}

export default LoadingDots`

const LOADING_SPINNER_CODE = `"use client"

import { motion, useReducedMotion } from "framer-motion"

export interface LoadingSpinnerProps {
  variant?: "arc" | "dots" | "pulse"
  size?: number
  color?: string
  className?: string
}

export function LoadingSpinner({ variant = "arc", size = 32, color = "#ffffff", className = "" }: LoadingSpinnerProps) {
  const reduce = useReducedMotion()
  const r = size * 0.38
  const cx = size / 2
  const circumference = 2 * Math.PI * r
  const dash = circumference * 0.72

  if (variant === "dots") {
    const count = 8
    return (
      <div className={className} style={{ position: "relative", width: size, height: size }} aria-label="Loading" role="status">
        {Array.from({ length: count }).map((_, i) => {
          const angle = (i / count) * 360
          const rad = (angle * Math.PI) / 180
          const x = cx + r * Math.sin(rad) - 2
          const y = cx - r * Math.cos(rad) - 2
          return (
            <motion.div
              key={i}
              style={{ position: "absolute", left: x, top: y, width: 4, height: 4, borderRadius: "50%", background: color }}
              animate={{ opacity: [1, 0.08] }}
              transition={{ duration: reduce ? 0 : 0.85, repeat: Infinity, delay: (i / count) * 0.85, ease: "linear" }}
            />
          )
        })}
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <motion.div
        className={className}
        style={{ width: size, height: size, borderRadius: "50%", background: color }}
        animate={reduce ? { opacity: [1, 0.2] } : { scale: [1, 1.45, 1], opacity: [0.8, 0.15, 0.8] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Loading"
        role="status"
      />
    )
  }

  return (
    <motion.svg
      className={className}
      width={size} height={size}
      viewBox={\`0 0 \${size} \${size}\`}
      fill="none"
      animate={reduce ? {} : { rotate: 360 }}
      transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
      aria-label="Loading"
      role="status"
    >
      <circle cx={cx} cy={cx} r={r} stroke={color + "25"} strokeWidth={size * 0.1} />
      <circle cx={cx} cy={cx} r={r} stroke={color} strokeWidth={size * 0.1} strokeLinecap="round" strokeDasharray={\`\${dash} \${circumference - dash}\`} style={{ transformOrigin: "center" }} />
    </motion.svg>
  )
}

export default LoadingSpinner`

const EMPTY_STATE_CODE = `"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface EmptyStateProps {
  icon?: ReactNode
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon, title = "Nothing here yet", description = "Get started by creating your first item.", action, className = "" }: EmptyStateProps) {
  const reduce = useReducedMotion()
  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "52px 24px", textAlign: "center", gap: 16 }}>
      <motion.div
        animate={reduce ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: 52, height: 52, borderRadius: 14, background: "#0c0c0e", border: "1px solid #1c1c1f", display: "flex", alignItems: "center", justifyContent: "center", color: "#2e2e32" }}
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
        <motion.div initial={reduce ? {} : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}>
          {action}
        </motion.div>
      )}
    </div>
  )
}

export default EmptyState`

const SUCCESS_STATE_CODE = `"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface SuccessStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
  size?: number
}

export function SuccessState({ title = "All done!", description = "Your changes have been saved successfully.", action, className = "", size = 56 }: SuccessStateProps) {
  const reduce = useReducedMotion()
  const s = size * 0.6
  const check = \`M \${s * 0.22} \${s * 0.5} L \${s * 0.44} \${s * 0.72} L \${s * 0.78} \${s * 0.3}\`
  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "52px 24px", textAlign: "center", gap: 20 }}>
      <motion.div
        initial={reduce ? {} : { scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
        style={{ width: size, height: size, borderRadius: "50%", background: "rgba(34,197,94,0.10)", border: "1.5px solid rgba(34,197,94,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <svg width={s} height={s} viewBox={\`0 0 \${s} \${s}\`} fill="none">
          <motion.path d={check} stroke="#22c55e" strokeWidth={s * 0.075} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }} />
        </svg>
      </motion.div>
      <motion.div initial={reduce ? {} : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.3, ease: [0.23, 1, 0.32, 1] }} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: "#f4f4f5", margin: 0 }}>{title}</p>
        <p style={{ fontSize: 13, color: "#52525b", margin: 0, maxWidth: 280, lineHeight: 1.55 }}>{description}</p>
      </motion.div>
      {action && (
        <motion.div initial={reduce ? {} : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}>{action}</motion.div>
      )}
    </div>
  )
}

export default SuccessState`

const ERROR_STATE_CODE = `"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface ErrorStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function ErrorState({ title = "Something went wrong", description = "An unexpected error occurred. Please try again.", action, className = "" }: ErrorStateProps) {
  const reduce = useReducedMotion()
  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "52px 24px", textAlign: "center", gap: 20 }}>
      <motion.div initial={reduce ? {} : { scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}>
        <motion.div
          animate={reduce ? {} : { x: [0, -5, 5, -4, 4, -2, 2, 0] }}
          transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
          style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(239,68,68,0.10)", border: "1.5px solid rgba(239,68,68,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <motion.path d="M5 5l12 12M17 5L5 17" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={reduce ? { duration: 0 } : { duration: 0.3, delay: 0.2, ease: [0.23, 1, 0.32, 1] }} />
          </svg>
        </motion.div>
      </motion.div>
      <motion.div initial={reduce ? {} : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.4, ease: [0.23, 1, 0.32, 1] }} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: "#f4f4f5", margin: 0 }}>{title}</p>
        <p style={{ fontSize: 13, color: "#52525b", margin: 0, maxWidth: 280, lineHeight: 1.55 }}>{description}</p>
      </motion.div>
      {action && (
        <motion.div initial={reduce ? {} : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.5, ease: [0.23, 1, 0.32, 1] }}>{action}</motion.div>
      )}
    </div>
  )
}

export default ErrorState`

export const feedbackRegistry: ComponentMeta[] = [
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "feedback",
    description: "A shimmer loading placeholder in text, card, avatar, and custom variants. The shimmer uses backgroundPositionX animation for smooth GPU-accelerated motion.",
    tags: ["feedback", "loading", "skeleton", "shimmer", "framer-motion"],
    props: [
      { name: "variant", type: '"text" | "card" | "avatar" | "custom"', default: '"text"', required: false, description: "Layout variant to display" },
      { name: "width", type: "number | string", required: false, description: "Width for the custom variant" },
      { name: "height", type: "number | string", required: false, description: "Height for the custom and avatar variant" },
      { name: "rounded", type: "number | string", required: false, description: "Border radius for the custom variant" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "lines", type: "number", default: "3", required: false, description: "Number of text lines for the text variant" },
    ],
    code: SKELETON_CODE,
  },
  {
    slug: "loading-dots",
    name: "Loading Dots",
    category: "feedback",
    description: "Three dots with a staggered bounce animation. Degrades to a gentle opacity pulse under reduced motion.",
    tags: ["feedback", "loading", "dots", "stagger", "animation", "framer-motion"],
    props: [
      { name: "size", type: "number", default: "6", required: false, description: "Dot diameter in px" },
      { name: "color", type: "string", default: '"#ffffff"', required: false, description: "Dot fill color" },
      { name: "gap", type: "number", default: "5", required: false, description: "Gap between dots in px" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: LOADING_DOTS_CODE,
  },
  {
    slug: "loading-spinner",
    name: "Loading Spinner",
    category: "feedback",
    description: "A customizable SVG spinner in three variants: arc (rotating partial circle), dots (orbiting dot ring), and pulse (scaling circle). Respects reduced motion.",
    tags: ["feedback", "loading", "spinner", "svg", "animation", "framer-motion"],
    props: [
      { name: "variant", type: '"arc" | "dots" | "pulse"', default: '"arc"', required: false, description: "Spinner animation style" },
      { name: "size", type: "number", default: "32", required: false, description: "Diameter in px" },
      { name: "color", type: "string", default: '"#ffffff"', required: false, description: "Spinner color" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: LOADING_SPINNER_CODE,
  },
  {
    slug: "empty-state",
    name: "Empty State",
    category: "feedback",
    description: "A centered empty state with a floating icon animation, staggered text entrance, and an optional action element. Autoplay float loops continuously.",
    tags: ["feedback", "empty", "state", "animation", "framer-motion"],
    props: [
      { name: "icon", type: "ReactNode", required: false, description: "Custom icon element; uses a default + icon if omitted" },
      { name: "title", type: "string", default: '"Nothing here yet"', required: false, description: "Heading text" },
      { name: "description", type: "string", required: false, description: "Supporting description text" },
      { name: "action", type: "ReactNode", required: false, description: "Optional action element (e.g. a button)" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: EMPTY_STATE_CODE,
  },
  {
    slug: "success-state",
    name: "Success State",
    category: "feedback",
    description: "An animated success indicator with a spring-entrance circle and a checkmark path that draws itself on mount. Text and action stagger in after the check completes.",
    tags: ["feedback", "success", "state", "checkmark", "animation", "framer-motion"],
    props: [
      { name: "title", type: "string", default: '"All done!"', required: false, description: "Heading text" },
      { name: "description", type: "string", required: false, description: "Supporting description text" },
      { name: "action", type: "ReactNode", required: false, description: "Optional action element" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "size", type: "number", default: "56", required: false, description: "Icon circle diameter in px" },
    ],
    code: SUCCESS_STATE_CODE,
  },
  {
    slug: "error-state",
    name: "Error State",
    category: "feedback",
    description: "An error indicator with a path-draw X animation and a horizontal shake on the icon after entry. Reduced motion degrades to a static fade-in.",
    tags: ["feedback", "error", "state", "shake", "animation", "framer-motion"],
    props: [
      { name: "title", type: "string", default: '"Something went wrong"', required: false, description: "Heading text" },
      { name: "description", type: "string", required: false, description: "Supporting description text" },
      { name: "action", type: "ReactNode", required: false, description: "Optional action element (e.g. a retry button)" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: ERROR_STATE_CODE,
  },
]
