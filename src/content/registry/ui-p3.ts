import type { ComponentMeta } from "@/types/component"

const TOAST_CODE = `"use client"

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

export default Toast`

const MODAL_CODE = `"use client"

/**
 * Modal
 * An accessible modal dialog with animated backdrop blur and spring card entry/exit.
 *
 * @prop open        - Whether the modal is open
 * @prop onClose     - Called when backdrop is clicked or Escape is pressed
 * @prop title       - Optional header title
 * @prop description - Optional description below the title
 * @prop children    - Modal body content
 * @prop className   - Additional CSS classes on the card
 * @prop showClose   - Whether to show the close button (default: true)
 */

import type { ReactNode } from "react"
import { useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  description?: string
  children?: ReactNode
  className?: string
  showClose?: boolean
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className = "",
  showClose = true,
}: ModalProps) {
  const reduce = useReducedMotion()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  const backdropInitial = { opacity: 0 }
  const backdropAnimate = { opacity: 1 }
  const backdropExit = { opacity: 0 }

  const cardInitial = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }
  const cardAnimate = reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
  const cardExit = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="modal-backdrop"
            initial={backdropInitial}
            animate={backdropAnimate}
            exit={backdropExit}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(4px)",
            }}
          />
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
              pointerEvents: "none",
            }}
          >
            <motion.div
              key="modal-card"
              initial={cardInitial}
              animate={cardAnimate}
              exit={cardExit}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              onClick={(e) => e.stopPropagation()}
              className={"bg-zinc-900 border border-zinc-800 rounded-2xl w-full shadow-2xl " + className}
              style={{
                maxWidth: 448,
                pointerEvents: "auto",
              }}
            >
              <div style={{ padding: 24 }}>
                {(title || showClose) && (
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                    {title && (
                      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#f4f4f5", lineHeight: "1.3" }}>
                        {title}
                      </h2>
                    )}
                    {showClose && (
                      <motion.button
                        onClick={onClose}
                        aria-label="Close"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        style={{
                          flexShrink: 0,
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "#71717a",
                          padding: 4,
                          lineHeight: 1,
                          marginLeft: "auto",
                        }}
                        className="hover:text-zinc-300"
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </motion.button>
                    )}
                  </div>
                )}
                {description && (
                  <p
                    style={{
                      margin: title ? "4px 0 0" : 0,
                      fontSize: 14,
                      color: "#a1a1aa",
                      lineHeight: "1.6",
                    }}
                  >
                    {description}
                  </p>
                )}
                {children && (
                  <div style={{ marginTop: 16 }}>
                    {children}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Modal`

const DRAWER_CODE = `"use client"

/**
 * Drawer
 * A spring-physics sheet that slides in from the bottom, left, or right,
 * with a backdrop blur overlay. Bottom drawer supports drag-to-dismiss.
 *
 * @prop open        - Whether the drawer is open
 * @prop onClose     - Called when backdrop is clicked, Escape is pressed, or dragged away
 * @prop side        - Which edge to anchor to: "bottom" | "left" | "right" (default: "bottom")
 * @prop title       - Optional header title
 * @prop children    - Drawer body content
 * @prop snapPoints  - Reserved for future snap-point support (default: false)
 * @prop className   - Additional CSS classes on the panel
 */

import type { ReactNode } from "react"
import { useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface DrawerProps {
  open: boolean
  onClose: () => void
  side?: "bottom" | "left" | "right"
  title?: string
  children?: ReactNode
  snapPoints?: boolean
  className?: string
}

function getPanelStyle(side: "bottom" | "left" | "right"): React.CSSProperties {
  if (side === "bottom") {
    return {
      position: "fixed",
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: "90vh",
      overflowY: "auto",
    }
  }
  if (side === "left") {
    return {
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
      width: 320,
      overflowY: "auto",
    }
  }
  return {
    position: "fixed",
    right: 0,
    top: 0,
    bottom: 0,
    width: 320,
    overflowY: "auto",
  }
}

function getPanelClassName(side: "bottom" | "left" | "right"): string {
  if (side === "bottom") {
    return "bg-zinc-900 border-t border-zinc-800 rounded-t-2xl"
  }
  if (side === "left") {
    return "bg-zinc-900 border-r border-zinc-800"
  }
  return "bg-zinc-900 border-l border-zinc-800"
}

function getPanelMotion(side: "bottom" | "left" | "right", reduce: boolean | null) {
  if (reduce) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0 },
    }
  }
  if (side === "bottom") {
    return {
      initial: { y: "100%" },
      animate: { y: 0 },
      exit: { y: "100%" },
      transition: { type: "spring" as const, stiffness: 350, damping: 35 },
    }
  }
  if (side === "left") {
    return {
      initial: { x: "-100%" },
      animate: { x: 0 },
      exit: { x: "-100%" },
      transition: { type: "spring" as const, stiffness: 350, damping: 35 },
    }
  }
  return {
    initial: { x: "100%" },
    animate: { x: 0 },
    exit: { x: "100%" },
    transition: { type: "spring" as const, stiffness: 350, damping: 35 },
  }
}

export function Drawer({
  open,
  onClose,
  side = "bottom",
  title,
  children,
  snapPoints: _snapPoints = false,
  className = "",
}: DrawerProps) {
  const reduce = useReducedMotion()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  const panelStyle = getPanelStyle(side)
  const panelClassName = getPanelClassName(side)
  const panelMotion = getPanelMotion(side, reduce)

  const dragProps = side === "bottom" && !reduce
    ? {
        drag: "y" as const,
        dragConstraints: { top: 0 },
        dragElastic: 0.2,
        onDragEnd: (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
          if (info.offset.y > 100 || info.velocity.y > 500) {
            onClose()
          }
        },
      }
    : {}

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(4px)",
            }}
          />
          <motion.div
            key="drawer-panel"
            initial={panelMotion.initial}
            animate={panelMotion.animate}
            exit={panelMotion.exit}
            transition={panelMotion.transition}
            {...dragProps}
            style={{ ...panelStyle, zIndex: 51 }}
            className={panelClassName + (className ? " " + className : "")}
          >
            {side === "bottom" && (
              <div
                aria-hidden="true"
                style={{
                  width: 40,
                  height: 4,
                  background: "#3f3f46",
                  borderRadius: 9999,
                  margin: "12px auto 8px",
                }}
              />
            )}
            {title && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 24px",
                  borderBottom: "1px solid rgba(39,39,42,0.6)",
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 500, color: "#f4f4f5" }}>
                  {title}
                </span>
                <motion.button
                  onClick={onClose}
                  aria-label="Close"
                  whileHover={reduce ? {} : { scale: 1.1 }}
                  whileTap={reduce ? {} : { scale: 0.9 }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#71717a",
                    padding: 4,
                    lineHeight: 1,
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </motion.button>
              </div>
            )}
            <div style={{ padding: "16px 24px" }}>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Drawer`

export const uiOverlaysRegistry: ComponentMeta[] = [
  {
    slug: "toast",
    name: "Toast",
    category: "ui",
    description:
      "A controlled toast notification with animated entry/exit, variant icons (success, error, warning, default), a linear progress bar that auto-dismisses, and configurable screen position.",
    tags: ["toast", "notification", "overlay", "animation", "framer-motion"],
    props: [
      {
        name: "show",
        type: "boolean",
        required: true,
        description: "Whether the toast is currently visible",
      },
      {
        name: "message",
        type: "string",
        required: true,
        description: "Primary message text displayed in the toast",
      },
      {
        name: "description",
        type: "string",
        required: false,
        description: "Optional secondary description shown below the message",
      },
      {
        name: "duration",
        type: "number",
        default: "4000",
        required: false,
        description: "Auto-dismiss duration in milliseconds; controls the progress bar animation",
      },
      {
        name: "variant",
        type: '"default" | "success" | "error" | "warning"',
        default: '"default"',
        required: false,
        description: "Visual style variant that changes the icon and accent color",
      },
      {
        name: "position",
        type: '"top-right" | "bottom-right" | "top-left" | "bottom-left"',
        default: '"bottom-right"',
        required: false,
        description: "Fixed screen position where the toast appears",
      },
      {
        name: "onDismiss",
        type: "() => void",
        required: false,
        description: "Called when the progress bar completes or the close button is clicked",
      },
    ],
    code: TOAST_CODE,
  },
  {
    slug: "modal",
    name: "Modal",
    category: "ui",
    description:
      "An accessible modal dialog with a spring-animated card and a static backdrop blur. Closes on backdrop click or Escape key. Supports title, description, arbitrary children, and an optional close button.",
    tags: ["modal", "dialog", "overlay", "animation", "framer-motion"],
    props: [
      {
        name: "open",
        type: "boolean",
        required: true,
        description: "Whether the modal is open",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Called when the backdrop is clicked or Escape is pressed",
      },
      {
        name: "title",
        type: "string",
        required: false,
        description: "Optional header title rendered as an h2",
      },
      {
        name: "description",
        type: "string",
        required: false,
        description: "Optional description text shown below the title",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Arbitrary content rendered in the modal body",
      },
      {
        name: "showClose",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to render the close button in the header",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes applied to the modal card",
      },
    ],
    code: MODAL_CODE,
  },
  {
    slug: "drawer",
    name: "Drawer",
    category: "ui",
    description:
      "A spring-physics sheet that slides in from the bottom, left, or right edge. The bottom variant includes a drag handle and drag-to-dismiss gesture. Closes on backdrop click or Escape key.",
    tags: ["drawer", "sheet", "overlay", "spring", "drag", "framer-motion"],
    props: [
      {
        name: "open",
        type: "boolean",
        required: true,
        description: "Whether the drawer is open",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Called when the backdrop is clicked, Escape is pressed, or the panel is dragged past the threshold",
      },
      {
        name: "side",
        type: '"bottom" | "left" | "right"',
        default: '"bottom"',
        required: false,
        description: "Which edge the drawer slides in from",
      },
      {
        name: "title",
        type: "string",
        required: false,
        description: "Optional header title shown at the top of the panel with a close button",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered inside the drawer panel",
      },
      {
        name: "snapPoints",
        type: "boolean",
        default: "false",
        required: false,
        description: "Reserved for future snap-point support (no-op currently)",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes applied to the drawer panel",
      },
    ],
    code: DRAWER_CODE,
  },
]
