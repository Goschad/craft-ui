"use client"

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

export default Modal
