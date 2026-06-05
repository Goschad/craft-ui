"use client"

/**
 * Pagination
 * Page number navigation with a shared-layout sliding active indicator.
 *
 * @prop total          - Total number of pages
 * @prop page           - Current active page (1-indexed)
 * @prop onPageChange   - Called with the new page number
 * @prop siblingCount   - Pages to show on each side of the current page (default: 1)
 * @prop className      - Additional CSS classes
 */

import { motion, useReducedMotion } from "framer-motion"

export interface PaginationProps {
  total: number
  page: number
  onPageChange: (page: number) => void
  siblingCount?: number
  className?: string
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

export function Pagination({
  total,
  page,
  onPageChange,
  siblingCount = 1,
  className = "",
}: PaginationProps) {
  const reduce = useReducedMotion()

  const pages: (number | "...")[] = []
  const left = Math.max(1, page - siblingCount)
  const right = Math.min(total, page + siblingCount)

  if (left > 2) { pages.push(1); if (left > 3) pages.push("...") }
  else if (left > 1) pages.push(...range(1, left - 1))

  pages.push(...range(left, right))

  if (right < total - 1) { pages.push("..."); pages.push(total) }
  else if (right < total) pages.push(...range(right + 1, total))

  const NavBtn = ({ dir }: { dir: "prev" | "next" }) => {
    const isPrev = dir === "prev"
    const disabled = isPrev ? page === 1 : page === total
    return (
      <motion.button
        type="button"
        onClick={() => onPageChange(isPrev ? Math.max(1, page - 1) : Math.min(total, page + 1))}
        disabled={disabled}
        whileTap={reduce || disabled ? {} : { scale: 0.9 }}
        style={{
          width: 32, height: 32, borderRadius: 6,
          background: "transparent",
          border: "1px solid #1c1c1f",
          color: disabled ? "#2e2e32" : "#71717a",
          cursor: disabled ? "not-allowed" : "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
        aria-label={isPrev ? "Previous page" : "Next page"}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d={isPrev ? "M8 2L4 6l4 4" : "M4 2l4 4-4 4"}
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          />
        </svg>
      </motion.button>
    )
  }

  return (
    <nav aria-label="Pagination" className={className}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <NavBtn dir="prev" />

        {pages.map((p, i) => {
          if (p === "...") {
            return (
              <span key={"ellipsis-" + i} style={{ width: 32, textAlign: "center", fontSize: 13, color: "#3f3f46" }}>
                ...
              </span>
            )
          }
          const isActive = p === page
          return (
            <motion.button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              whileTap={reduce ? {} : { scale: 0.9 }}
              style={{
                position: "relative",
                width: 32, height: 32, borderRadius: 6,
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "#09090b" : "#71717a",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="pagination-active"
                  style={{
                    position: "absolute", inset: 0,
                    borderRadius: 6,
                    background: "#ffffff",
                  }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <span style={{ position: "relative", zIndex: 1 }}>{p}</span>
            </motion.button>
          )
        })}

        <NavBtn dir="next" />
      </div>
    </nav>
  )
}

export default Pagination
