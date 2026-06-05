"use client"

/**
 * Table
 * A sortable data table with staggered row entrance animation.
 *
 * @prop columns    - Column definitions with key, label, optional sortable flag, and custom render
 * @prop data       - Array of row data objects
 * @prop className  - Additional CSS classes
 * @prop emptyText  - Text shown when data is empty
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface Column<T> {
  key: keyof T
  label: string
  sortable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

export interface TableProps<T extends object> {
  columns: Column<T>[]
  data: T[]
  className?: string
  emptyText?: string
}

export function Table<T extends object>({
  columns,
  data,
  className = "",
  emptyText = "No data available",
}: TableProps<T>) {
  const reduce = useReducedMotion()
  const [sortKey, setSortKey] = useState<keyof T | null>(null)
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  function handleSort(key: keyof T) {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc")
    else { setSortKey(key); setSortDir("asc") }
  }

  const sorted = sortKey
    ? [...data].sort((a, b) => {
        const cmp = String(a[sortKey]).localeCompare(String(b[sortKey]), undefined, { numeric: true })
        return sortDir === "asc" ? cmp : -cmp
      })
    : data

  return (
    <div className={className} style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                onClick={() => col.sortable && handleSort(col.key)}
                style={{
                  padding: "10px 14px",
                  textAlign: "left",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#3f3f46",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  cursor: col.sortable ? "pointer" : "default",
                  userSelect: "none",
                  borderBottom: "1px solid #141416",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {col.label}
                  {col.sortable && (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ opacity: sortKey === col.key ? 1 : 0.3 }}>
                      {sortKey === col.key && sortDir === "asc"
                        ? <path d="M1 6l3-4 3 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                        : <path d="M1 2l3 4 3-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                      }
                    </svg>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ padding: "32px 14px", textAlign: "center", color: "#27272a", fontSize: 13 }}
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row, i) => (
              <motion.tr
                key={i}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.24, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }
                }
                style={{ borderBottom: "1px solid #0e0e10" }}
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    style={{ padding: "11px 14px", color: "#a1a1aa", whiteSpace: "nowrap" }}
                  >
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
