"use client"

/**
 * Breadcrumb
 * A staggered-entrance breadcrumb trail with configurable separators.
 *
 * @prop items      - Array of { label, href?, icon? } breadcrumb items
 * @prop className  - Additional CSS classes
 * @prop separator  - Separator style: "chevron" | "slash" | "dot" (default: "chevron")
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface BreadcrumbItem {
  label: string
  href?: string
  icon?: ReactNode
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
  separator?: "chevron" | "slash" | "dot"
}

function Separator({ type }: { type: "chevron" | "slash" | "dot" }) {
  if (type === "slash") {
    return <span style={{ color: "#27272a", fontSize: 14, lineHeight: 1 }}>/</span>
  }
  if (type === "dot") {
    return <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#27272a", display: "inline-block", flexShrink: 0 }} />
  }
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
      <path d="M4 3l4 3-4 3" stroke="#27272a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Breadcrumb({
  items,
  className = "",
  separator = "chevron",
}: BreadcrumbProps) {
  const reduce = useReducedMotion()

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol style={{ display: "flex", alignItems: "center", gap: 6, listStyle: "none", margin: 0, padding: 0, flexWrap: "wrap" }}>
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <motion.li
              key={i}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.24, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }
              }
            >
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  style={{
                    fontSize: 13,
                    color: "#71717a",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#d4d4d8" }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#71717a" }}
                >
                  {item.icon}
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  style={{
                    fontSize: 13,
                    color: isLast ? "#f4f4f5" : "#71717a",
                    fontWeight: isLast ? 500 : 400,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  {item.icon}
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                  <Separator type={separator} />
                </span>
              )}
            </motion.li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
