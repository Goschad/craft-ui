"use client"

/**
 * NavMenu
 * An animated dropdown menu with staggered item reveal.
 *
 * @prop trigger    - The element that opens the menu on click
 * @prop items      - Array of { label, href?, description?, icon? } menu items
 * @prop className  - Additional CSS classes
 * @prop align      - Dropdown alignment: "left" (default) | "right"
 */

import type { ReactNode } from "react"
import { useState, useRef, useEffect } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface NavMenuItem {
  label: string
  href?: string
  description?: string
  icon?: ReactNode
}

export interface NavMenuProps {
  trigger: ReactNode
  items: NavMenuItem[]
  className?: string
  align?: "left" | "right"
}

export function NavMenu({
  trigger,
  items,
  className = "",
  align = "left",
}: NavMenuProps) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function close(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [])

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "relative", display: "inline-block" }}
    >
      <div onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>
        {trigger}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            transition={reduce ? { duration: 0 } : { duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              [align === "right" ? "right" : "left"]: 0,
              background: "#0c0c0e",
              border: "1px solid #1c1c1f",
              borderRadius: 10,
              minWidth: 220,
              zIndex: 50,
              overflow: "hidden",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              padding: 4,
            }}
          >
            {items.map((item, i) => (
              <motion.a
                key={i}
                href={item.href ?? "#"}
                onClick={() => setOpen(false)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.14, delay: i * 0.035, ease: [0.23, 1, 0.32, 1] }
                }
                whileHover={reduce ? {} : { backgroundColor: "rgba(255,255,255,0.04)" }}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "10px 12px",
                  textDecoration: "none",
                  borderRadius: 6,
                }}
              >
                {item.icon && (
                  <span style={{ flexShrink: 0, color: "#52525b", marginTop: 1 }}>{item.icon}</span>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#f4f4f5" }}>{item.label}</div>
                  {item.description && (
                    <div style={{ fontSize: 12, color: "#52525b", marginTop: 2, lineHeight: 1.4 }}>{item.description}</div>
                  )}
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default NavMenu
