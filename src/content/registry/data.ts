import type { ComponentMeta } from "@/types/component"

const STAT_CARD_CODE = `"use client"

import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface StatCardProps {
  value: number
  label: string
  prefix?: string
  suffix?: string
  decimals?: number
  trend?: number
  icon?: ReactNode
  className?: string
  duration?: number
}

export function StatCard({ value, label, prefix = "", suffix = "", decimals = 0, trend, icon, className = "", duration = 1.4 }: StatCardProps) {
  const reduce = useReducedMotion()
  const [displayed, setDisplayed] = useState(reduce ? value : 0)
  const frameRef = useRef<number>()

  useEffect(() => {
    if (reduce) { setDisplayed(value); return }
    const start = Date.now()
    const ms = duration * 1000
    function tick() {
      const t = Math.min(1, (Date.now() - start) / ms)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayed(eased * value)
      if (t < 1) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current) }
  }, [value, duration, reduce])

  const up = trend !== undefined && trend >= 0

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      style={{ background: "#09090b", border: "1px solid #141416", borderRadius: 12, padding: "20px 22px", display: "flex", flexDirection: "column", gap: 10 }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <p style={{ fontSize: 12, color: "#52525b", margin: 0, fontWeight: 500, letterSpacing: "0.02em" }}>{label}</p>
        {icon && <span style={{ color: "#27272a" }}>{icon}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, lineHeight: 1 }}>
        <span style={{ fontSize: 30, fontWeight: 700, color: "#f4f4f5", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
          {prefix}{displayed.toFixed(decimals)}{suffix}
        </span>
        {trend !== undefined && (
          <motion.span
            initial={reduce ? {} : { opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: duration }}
            style={{ fontSize: 13, fontWeight: 600, color: up ? "#22c55e" : "#ef4444", marginBottom: 3 }}
          >
            {up ? "+" : ""}{trend}%
          </motion.span>
        )}
      </div>
    </motion.div>
  )
}

export default StatCard`

const TIMELINE_CODE = `"use client"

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
  default: "#27272a", success: "#22c55e", error: "#ef4444", warning: "#eab308",
}

export function Timeline({ items, className = "" }: TimelineProps) {
  const reduce = useReducedMotion()
  return (
    <div className={className} style={{ position: "relative" }}>
      <motion.div
        style={{ position: "absolute", left: 15, top: 16, width: 1, background: "linear-gradient(to bottom, #1c1c1f, #141416)" }}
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
              transition={reduce ? { duration: 0 } : { duration: 0.35, delay: 0.12 + i * 0.09, ease: [0.23, 1, 0.32, 1] }}
              style={{ display: "flex", gap: 18, paddingBottom: i < items.length - 1 ? 28 : 0 }}
            >
              <div style={{ flexShrink: 0, position: "relative", zIndex: 1 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#09090b", border: \`2px solid \${color}\`, display: "flex", alignItems: "center", justifyContent: "center", color }}>
                  {item.icon ?? <div style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />}
                </div>
              </div>
              <div style={{ paddingTop: 5, flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: "#f4f4f5", margin: 0 }}>{item.title}</p>
                  {item.date && <span style={{ fontSize: 11, color: "#3f3f46", flexShrink: 0 }}>{item.date}</span>}
                </div>
                {item.description && <p style={{ fontSize: 13, color: "#52525b", margin: "4px 0 0", lineHeight: 1.55 }}>{item.description}</p>}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Timeline`

const TABLE_CODE = `"use client"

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

export function Table<T extends object>({ columns, data, className = "", emptyText = "No data available" }: TableProps<T>) {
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
                style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#3f3f46", letterSpacing: "0.04em", textTransform: "uppercase", cursor: col.sortable ? "pointer" : "default", userSelect: "none", borderBottom: "1px solid #141416", whiteSpace: "nowrap" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {col.label}
                  {col.sortable && (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ opacity: sortKey === col.key ? 1 : 0.3 }}>
                      {sortKey === col.key && sortDir === "asc" ? <path d="M1 6l3-4 3 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /> : <path d="M1 2l3 4 3-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />}
                    </svg>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr><td colSpan={columns.length} style={{ padding: "32px 14px", textAlign: "center", color: "#27272a", fontSize: 13 }}>{emptyText}</td></tr>
          ) : (
            sorted.map((row, i) => (
              <motion.tr
                key={i}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.24, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
                style={{ borderBottom: "1px solid #0e0e10" }}
              >
                {columns.map((col) => (
                  <td key={String(col.key)} style={{ padding: "11px 14px", color: "#a1a1aa", whiteSpace: "nowrap" }}>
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

export default Table`

const CODE_SNIPPET_CODE = `"use client"

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface CodeSnippetProps {
  code: string
  language?: string
  filename?: string
  className?: string
  showLineNumbers?: boolean
}

export function CodeSnippet({ code, language = "tsx", filename, className = "", showLineNumbers = true }: CodeSnippetProps) {
  const reduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const lines = code.split("\\n")

  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={className} style={{ background: "#09090b", border: "1px solid #141416", borderRadius: 10, overflow: "hidden", fontFamily: "monospace" }}>
      {(filename || language) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 14px", borderBottom: "1px solid #141416", background: "#0c0c0e" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 5 }}>
              {["#ef4444", "#eab308", "#22c55e"].map((c) => <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c, opacity: 0.5 }} />)}
            </div>
            {filename && <span style={{ fontSize: 12, color: "#52525b" }}>{filename}</span>}
          </div>
          <span style={{ fontSize: 10, color: "#27272a", textTransform: "uppercase", letterSpacing: "0.08em" }}>{language}</span>
        </div>
      )}
      <div style={{ position: "relative" }}>
        <motion.button
          type="button"
          onClick={copy}
          whileTap={reduce ? {} : { scale: 0.88 }}
          style={{ position: "absolute", top: 10, right: 10, background: "#141416", border: "1px solid #1c1c1f", borderRadius: 6, padding: "5px 9px", cursor: "pointer", zIndex: 1 }}
          aria-label="Copy code"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span key="copied" initial={reduce ? {} : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? {} : { opacity: 0, scale: 0.8 }} transition={{ duration: 0.12 }} style={{ fontSize: 11, color: "#22c55e", fontFamily: "sans-serif" }}>Copied</motion.span>
            ) : (
              <motion.svg key="copy" width="13" height="13" viewBox="0 0 13 13" fill="none" initial={reduce ? {} : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? {} : { opacity: 0, scale: 0.8 }} transition={{ duration: 0.12 }} style={{ color: "#52525b", display: "block" }}>
                <rect x="1" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M4 4V3A1.5 1.5 0 015.5 1.5H10A1.5 1.5 0 0111.5 3V7.5A1.5 1.5 0 0110 9H9" stroke="currentColor" strokeWidth="1.2" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
        <div style={{ overflowX: "auto", padding: "14px 0" }}>
          <table style={{ borderSpacing: 0, borderCollapse: "collapse", minWidth: "100%" }}>
            <tbody>
              {lines.map((line, i) => (
                <tr key={i}>
                  {showLineNumbers && <td style={{ padding: "0 14px 0 16px", textAlign: "right", fontSize: 11, color: "#27272a", userSelect: "none", verticalAlign: "top", minWidth: 32, lineHeight: "19px" }}>{i + 1}</td>}
                  <td style={{ padding: "0 52px 0 14px", fontSize: 12, color: "#a1a1aa", lineHeight: "19px", whiteSpace: "pre", verticalAlign: "top" }}>{line || "\\u200B"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CodeSnippet`

const CALLOUT_CODE = `"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export type CalloutVariant = "info" | "warning" | "error" | "success"

export interface CalloutProps {
  variant?: CalloutVariant
  title?: string
  children: ReactNode
  className?: string
  icon?: ReactNode
}

const STYLES: Record<CalloutVariant, { bg: string; border: string; icon: string; title: string }> = {
  info:    { bg: "rgba(96,165,250,0.05)",  border: "rgba(96,165,250,0.18)",  icon: "#60a5fa", title: "#93c5fd" },
  warning: { bg: "rgba(234,179,8,0.05)",   border: "rgba(234,179,8,0.18)",   icon: "#eab308", title: "#fde047" },
  error:   { bg: "rgba(239,68,68,0.05)",   border: "rgba(239,68,68,0.18)",   icon: "#ef4444", title: "#fca5a5" },
  success: { bg: "rgba(34,197,94,0.05)",   border: "rgba(34,197,94,0.18)",   icon: "#22c55e", title: "#86efac" },
}

const ICONS: Record<CalloutVariant, ReactNode> = {
  info: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" /><path d="M7 6.5v3.5M7 4.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>,
  warning: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2L12.5 12H1.5L7 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /><path d="M7 6v3M7 10.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>,
  error: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" /><path d="M4.5 4.5l5 5M9.5 4.5l-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>,
  success: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" /><path d="M4.5 7l2 2.5L9.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
}

export function Callout({ variant = "info", title, children, className = "", icon }: CalloutProps) {
  const reduce = useReducedMotion()
  const s = STYLES[variant]
  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      style={{ background: s.bg, border: \`1px solid \${s.border}\`, borderRadius: 8, padding: "12px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}
    >
      <span style={{ flexShrink: 0, color: s.icon, marginTop: 1 }}>{icon ?? ICONS[variant]}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <p style={{ fontSize: 13, fontWeight: 600, color: s.title, margin: "0 0 3px" }}>{title}</p>}
        <div style={{ fontSize: 13, color: "#71717a", lineHeight: 1.6 }}>{children}</div>
      </div>
    </motion.div>
  )
}

export default Callout`

export const dataRegistry: ComponentMeta[] = [
  {
    slug: "stat-card",
    name: "Stat Card",
    category: "data",
    description: "A metric card that counts up to its target value on mount using an ease-out cubic animation, with an optional trend indicator that fades in after the count completes.",
    tags: ["data", "stat", "counter", "animation", "framer-motion"],
    props: [
      { name: "value", type: "number", required: true, description: "The numeric value to count up to" },
      { name: "label", type: "string", required: true, description: "Metric label text" },
      { name: "prefix", type: "string", required: false, description: "Text before the number (e.g. '$')" },
      { name: "suffix", type: "string", required: false, description: "Text after the number (e.g. '%')" },
      { name: "decimals", type: "number", default: "0", required: false, description: "Decimal places to display" },
      { name: "trend", type: "number", required: false, description: "Trend percentage shown in green (positive) or red (negative)" },
      { name: "icon", type: "ReactNode", required: false, description: "Optional icon shown top-right" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "duration", type: "number", default: "1.4", required: false, description: "Count-up animation duration in seconds" },
    ],
    code: STAT_CARD_CODE,
  },
  {
    slug: "timeline",
    name: "Timeline",
    category: "data",
    description: "A vertical timeline where the connecting line draws itself on mount and each item stagger-animates in from the left. Supports success, error, and warning color variants.",
    tags: ["data", "timeline", "stagger", "animation", "framer-motion"],
    props: [
      { name: "items", type: "TimelineItem[]", required: true, description: "Array of timeline items with id, title, optional description, date, icon, and variant" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: TIMELINE_CODE,
  },
  {
    slug: "table",
    name: "Table",
    category: "data",
    description: "A sortable data table with staggered row fade-in animation on mount and sort direction indicator on column headers. Generic over the row data type.",
    tags: ["data", "table", "sort", "stagger", "animation", "framer-motion"],
    props: [
      { name: "columns", type: "Column<T>[]", required: true, description: "Column definitions with key, label, optional sortable flag, and custom render function" },
      { name: "data", type: "T[]", required: true, description: "Array of row data objects" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "emptyText", type: "string", default: '"No data available"', required: false, description: "Text shown when data array is empty" },
    ],
    code: TABLE_CODE,
  },
  {
    slug: "code-snippet",
    name: "Code Snippet",
    category: "data",
    description: "A code block with a macOS-style window chrome, line numbers, and a copy button that crossfades to a 'Copied' confirmation. Monospace table layout preserves whitespace.",
    tags: ["data", "code", "snippet", "copy", "animation", "framer-motion"],
    props: [
      { name: "code", type: "string", required: true, description: "The code string to display" },
      { name: "language", type: "string", default: '"tsx"', required: false, description: "Language label shown in the header" },
      { name: "filename", type: "string", required: false, description: "Optional filename shown in the header tab" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "showLineNumbers", type: "boolean", default: "true", required: false, description: "Whether to show line numbers" },
    ],
    code: CODE_SNIPPET_CODE,
  },
  {
    slug: "callout",
    name: "Callout",
    category: "data",
    description: "An info/warning/error/success callout with tinted background, variant-colored border, and a matching icon. Fades up on mount with a subtle translate.",
    tags: ["data", "callout", "info", "alert", "animation", "framer-motion"],
    props: [
      { name: "variant", type: '"info" | "warning" | "error" | "success"', default: '"info"', required: false, description: "Callout color variant" },
      { name: "title", type: "string", required: false, description: "Optional bold title line" },
      { name: "children", type: "ReactNode", required: true, description: "Callout body content" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "icon", type: "ReactNode", required: false, description: "Custom icon; uses the default variant icon if omitted" },
    ],
    code: CALLOUT_CODE,
  },
]
