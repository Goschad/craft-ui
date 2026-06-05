"use client"

/**
 * Timeline
 * A vertical timeline with an animated connecting line draw and staggered item entrance.
 *
 * @prop items      - Array of timeline items
 * @prop className  - Additional CSS classes
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface TimelineItem {
  id: string
  title: string
  description?: string
  date?: string
  icon?: ReactNode
  variant?: "default" | "success" | "error" | "warning"
}

export interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

const COLORS: Record<string, string> = {
  default: "#27272a",
  success: "#22c55e",
  error: "#ef4444",
  warning: "#eab308",
}

export function Timeline({ items, className = "" }: TimelineProps) {
  const reduce = useReducedMotion()

  return (
    <div className={className} style={{ position: "relative" }}>
      <motion.div
        style={{
          position: "absolute",
          left: 15,
          top: 16,
          width: 1,
          background: "linear-gradient(to bottom, #1c1c1f, #141416)",
        }}
        initial={{ height: 0 }}
        animate={{ height: "calc(100% - 32px)" }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
      />

      <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((item, i) => {
          const color = COLORS[item.variant ?? "default"]
          return (
            <motion.div
              key={item.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.35, delay: 0.12 + i * 0.09, ease: [0.23, 1, 0.32, 1] }
              }
              style={{
                display: "flex",
                gap: 18,
                paddingBottom: i < items.length - 1 ? 28 : 0,
              }}
            >
              <div style={{ flexShrink: 0, position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#09090b",
                    border: `2px solid ${color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color,
                  }}
                >
                  {item.icon ?? (
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
                  )}
                </div>
              </div>
              <div style={{ paddingTop: 5, flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: "#f4f4f5", margin: 0 }}>{item.title}</p>
                  {item.date && (
                    <span style={{ fontSize: 11, color: "#3f3f46", flexShrink: 0 }}>{item.date}</span>
                  )}
                </div>
                {item.description && (
                  <p style={{ fontSize: 13, color: "#52525b", margin: "4px 0 0", lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Timeline
