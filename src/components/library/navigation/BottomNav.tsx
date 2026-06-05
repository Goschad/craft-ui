"use client"

/**
 * BottomNav
 * A mobile-style bottom navigation bar with a shared-layout blob indicator.
 *
 * @prop items            - Array of { id, label, icon } nav items
 * @prop defaultActive    - The id of the initially active item
 * @prop onActiveChange   - Called with the new active id
 * @prop className        - Additional CSS classes
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface BottomNavItem {
  id: string
  label: string
  icon: ReactNode
}

export interface BottomNavProps {
  items: BottomNavItem[]
  defaultActive?: string
  onActiveChange?: (id: string) => void
  className?: string
}

export function BottomNav({
  items,
  defaultActive,
  onActiveChange,
  className = "",
}: BottomNavProps) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(defaultActive ?? items[0]?.id ?? "")

  function activate(id: string) {
    setActive(id)
    onActiveChange?.(id)
  }

  return (
    <nav
      className={className}
      style={{
        display: "flex",
        alignItems: "stretch",
        background: "#09090b",
        borderTop: "1px solid #0e0e10",
        padding: "6px 8px",
        gap: 2,
      }}
    >
      {items.map((item) => {
        const isActive = item.id === active
        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => activate(item.id)}
            whileTap={reduce ? {} : { scale: 0.9 }}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: "8px 4px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              position: "relative",
              borderRadius: 10,
            }}
            aria-current={isActive ? "page" : undefined}
          >
            {isActive && (
              <motion.div
                layoutId="bottom-nav-blob"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.05)",
                }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 42 }}
              />
            )}
            <motion.div
              animate={{ color: isActive ? "#f4f4f5" : "#3f3f46" }}
              transition={reduce ? { duration: 0 } : { duration: 0.18 }}
              style={{ position: "relative", zIndex: 1 }}
            >
              {item.icon}
            </motion.div>
            <motion.span
              animate={{
                color: isActive ? "#f4f4f5" : "#3f3f46",
                fontWeight: isActive ? 500 : 400,
              }}
              transition={reduce ? { duration: 0 } : { duration: 0.18 }}
              style={{ fontSize: 10, position: "relative", zIndex: 1 }}
            >
              {item.label}
            </motion.span>
          </motion.button>
        )
      })}
    </nav>
  )
}

export default BottomNav
