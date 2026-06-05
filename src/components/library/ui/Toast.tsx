"use client"

/**
 * Toast
 * A controlled toast notification with animated entry/exit, variant icons,
 * and a progress bar that calls onDismiss when it completes.
 *
 * @prop show        - Whether the toast is visible
 * @prop message     - Primary message text
 * @prop description - Optional secondary description
 * @prop duration    - Auto-dismiss duration in ms (default: 4000)
 * @prop variant     - Visual style: "default" | "success" | "error" | "warning" (default: "default")
 * @prop position    - Screen position (default: "bottom-right")
 * @prop onDismiss   - Called when the progress bar completes or close is clicked
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface ToastProps {
  show: boolean
  message: string
  description?: string
  duration?: number
  variant?: "default" | "success" | "error" | "warning"
  position?: "top-right" | "bottom-right" | "top-left" | "bottom-left"
  onDismiss?: () => void
}

const VARIANT_COLORS: Record<string, string> = {
  default: "#71717a",
  success: "#22c55e",
  error: "#ef4444",
  warning: "#eab308",
}

const VARIANT_ICONS: Record<string, string> = {
  default: "i",
  success: "✓",
  error: "✕",
  warning: "!",
}

const VARIANT_ICON_COLORS: Record<string, string> = {
  default: "#a1a1aa",
  success: "#22c55e",
  error: "#ef4444",
  warning: "#eab308",
}

const POSITION_STYLES: Record<string, React.CSSProperties> = {
  "bottom-right": { position: "fixed", bottom: 24, right: 24 },
  "bottom-left":  { position: "fixed", bottom: 24, left: 24 },
  "top-right":    { position: "fixed", top: 24, right: 24 },
  "top-left":     { position: "fixed", top: 24, left: 24 },
}

export function Toast({
  show,
  message,
  description,
  duration = 4000,
  variant = "default",
  position = "bottom-right",
  onDismiss,
}: ToastProps) {
  const reduce = useReducedMotion()

  const isBottom = position.startsWith("bottom")
  const yStart = isBottom ? 16 : -16
  const yExit = isBottom ? 8 : -8

  const accentColor = VARIANT_COLORS[variant] ?? VARIANT_COLORS.default
  const iconChar = VARIANT_ICONS[variant] ?? VARIANT_ICONS.default
  const iconColor = VARIANT_ICON_COLORS[variant] ?? VARIANT_ICON_COLORS.default
  const positionStyle = POSITION_STYLES[position] ?? POSITION_STYLES["bottom-right"]

  const initial = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: yStart, scale: 0.95 }

  const animate = reduce
    ? { opacity: 1 }
    : { opacity: 1, y: 0, scale: 1 }

  const exit = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: yExit, scale: 0.95 }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="toast"
          initial={initial}
          animate={animate}
          exit={exit}
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
          style={{
            ...positionStyle,
            maxWidth: 320,
            width: "100%",
            zIndex: 9999,
          }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px" }}>
            <span
              aria-hidden="true"
              style={{
                flexShrink: 0,
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: "1.5px solid " + iconColor,
                color: iconColor,
                fontSize: 11,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 1,
              }}
            >
              {iconChar}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "#f4f4f5", lineHeight: "1.4" }}>
                {message}
              </p>
              {description && (
                <p style={{ margin: "2px 0 0", fontSize: 13, color: "#a1a1aa", lineHeight: "1.4" }}>
                  {description}
                </p>
              )}
            </div>
            <button
              onClick={onDismiss}
              aria-label="Dismiss"
              style={{
                flexShrink: 0,
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#71717a",
                padding: 2,
                lineHeight: 1,
                marginTop: 1,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#d4d4d8" }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#71717a" }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <motion.div
            key={show ? "progress-" + variant : "idle"}
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            style={{
              height: 2,
              background: accentColor,
              transformOrigin: "left",
            }}
            transition={{ duration: duration / 1000, ease: "linear" }}
            onAnimationComplete={onDismiss}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ToastDemo() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    if (!show) {
      const t = setTimeout(() => setShow(true), 800)
      return () => clearTimeout(t)
    }
  }, [show])
  return (
    <Toast
      show={show}
      message="Action completed"
      description="Your changes have been saved."
      onDismiss={() => setShow(false)}
    />
  )
}

export default Toast
