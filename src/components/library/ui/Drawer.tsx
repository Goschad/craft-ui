"use client"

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

export default Drawer
