import type { ComponentMeta } from "@/types/component"

const BREADCRUMB_CODE = `"use client"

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
  if (type === "slash") return <span style={{ color: "#27272a", fontSize: 14, lineHeight: 1 }}>/</span>
  if (type === "dot") return <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#27272a", display: "inline-block", flexShrink: 0 }} />
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
      <path d="M4 3l4 3-4 3" stroke="#27272a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Breadcrumb({ items, className = "", separator = "chevron" }: BreadcrumbProps) {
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
              transition={reduce ? { duration: 0 } : { duration: 0.24, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
            >
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  style={{ fontSize: 13, color: "#71717a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4, transition: "color 0.15s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#d4d4d8" }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#71717a" }}
                >
                  {item.icon}{item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  style={{ fontSize: 13, color: isLast ? "#f4f4f5" : "#71717a", fontWeight: isLast ? 500 : 400, display: "inline-flex", alignItems: "center", gap: 4 }}
                >
                  {item.icon}{item.label}
                </span>
              )}
              {!isLast && <span style={{ display: "flex", alignItems: "center", flexShrink: 0 }}><Separator type={separator} /></span>}
            </motion.li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb`

const PAGINATION_CODE = `"use client"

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

export function Pagination({ total, page, onPageChange, siblingCount = 1, className = "" }: PaginationProps) {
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
        style={{ width: 32, height: 32, borderRadius: 6, background: "transparent", border: "1px solid #1c1c1f", color: disabled ? "#2e2e32" : "#71717a", cursor: disabled ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        aria-label={isPrev ? "Previous page" : "Next page"}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d={isPrev ? "M8 2L4 6l4 4" : "M4 2l4 4-4 4"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </motion.button>
    )
  }

  return (
    <nav aria-label="Pagination" className={className}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <NavBtn dir="prev" />
        {pages.map((p, i) => {
          if (p === "...") return <span key={"e" + i} style={{ width: 32, textAlign: "center", fontSize: 13, color: "#3f3f46" }}>...</span>
          const isActive = p === page
          return (
            <motion.button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              whileTap={reduce ? {} : { scale: 0.9 }}
              style={{ position: "relative", width: 32, height: 32, borderRadius: 6, fontSize: 13, fontWeight: isActive ? 600 : 400, color: isActive ? "#09090b" : "#71717a", background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="pagination-active"
                  style={{ position: "absolute", inset: 0, borderRadius: 6, background: "#ffffff" }}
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

export default Pagination`

const BOTTOM_NAV_CODE = `"use client"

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

export function BottomNav({ items, defaultActive, onActiveChange, className = "" }: BottomNavProps) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(defaultActive ?? items[0]?.id ?? "")

  function activate(id: string) {
    setActive(id)
    onActiveChange?.(id)
  }

  return (
    <nav className={className} style={{ display: "flex", alignItems: "stretch", background: "#09090b", borderTop: "1px solid #0e0e10", padding: "6px 8px", gap: 2 }}>
      {items.map((item) => {
        const isActive = item.id === active
        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => activate(item.id)}
            whileTap={reduce ? {} : { scale: 0.9 }}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "8px 4px", background: "transparent", border: "none", cursor: "pointer", position: "relative", borderRadius: 10 }}
            aria-current={isActive ? "page" : undefined}
          >
            {isActive && (
              <motion.div
                layoutId="bottom-nav-blob"
                style={{ position: "absolute", inset: 0, borderRadius: 10, background: "rgba(255,255,255,0.05)" }}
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
              animate={{ color: isActive ? "#f4f4f5" : "#3f3f46", fontWeight: isActive ? 500 : 400 }}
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

export default BottomNav`

const NAV_MENU_CODE = `"use client"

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

export function NavMenu({ trigger, items, className = "", align = "left" }: NavMenuProps) {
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
    <div ref={containerRef} className={className} style={{ position: "relative", display: "inline-block" }}>
      <div onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>{trigger}</div>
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
                transition={reduce ? { duration: 0 } : { duration: 0.14, delay: i * 0.035, ease: [0.23, 1, 0.32, 1] }}
                whileHover={reduce ? {} : { backgroundColor: "rgba(255,255,255,0.04)" }}
                style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "10px 12px", textDecoration: "none", borderRadius: 6 }}
              >
                {item.icon && <span style={{ flexShrink: 0, color: "#52525b", marginTop: 1 }}>{item.icon}</span>}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#f4f4f5" }}>{item.label}</div>
                  {item.description && <div style={{ fontSize: 12, color: "#52525b", marginTop: 2, lineHeight: 1.4 }}>{item.description}</div>}
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default NavMenu`

const COMMAND_MENU_CODE = `"use client"

import type { ReactNode } from "react"
import { useState, useEffect, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface CommandItem {
  id: string
  label: string
  description?: string
  icon?: ReactNode
  shortcut?: string
  onSelect?: () => void
}

export interface CommandMenuProps {
  items: CommandItem[]
  placeholder?: string
  trigger?: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

export function CommandMenu({ items, placeholder = "Search commands...", trigger, open: controlledOpen, onOpenChange, className = "" }: CommandMenuProps) {
  const reduce = useReducedMotion()
  const [localOpen, setLocalOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [focused, setFocused] = useState(0)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : localOpen
  const inputRef = useRef<HTMLInputElement>(null)

  function setOpen(v: boolean) {
    if (!isControlled) setLocalOpen(v)
    onOpenChange?.(v)
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setOpen(true) }
      if (e.key === "Escape" && open) setOpen(false)
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [open])

  useEffect(() => {
    if (open) { setTimeout(() => inputRef.current?.focus(), reduce ? 0 : 60); setQuery(""); setFocused(0) }
  }, [open, reduce])

  const filtered = query.trim() ? items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()) || i.description?.toLowerCase().includes(query.toLowerCase())) : items

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setFocused((f) => Math.min(f + 1, filtered.length - 1)) }
    if (e.key === "ArrowUp") { e.preventDefault(); setFocused((f) => Math.max(f - 1, 0)) }
    if (e.key === "Enter" && filtered[focused]) { filtered[focused].onSelect?.(); setOpen(false) }
  }

  return (
    <>
      {trigger && <div onClick={() => setOpen(true)} style={{ cursor: "pointer" }}>{trigger}</div>}
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="cmd-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.15 }} onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)", zIndex: 100 }} />
            <div style={{ position: "fixed", inset: 0, zIndex: 101, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "18vh", pointerEvents: "none" }}>
              <motion.div
                key="cmd-panel"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -10 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 38 }}
                className={className}
                onKeyDown={handleKeyDown}
                style={{ width: "100%", maxWidth: 540, background: "#0c0c0e", border: "1px solid #1c1c1f", borderRadius: 12, overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.8)", pointerEvents: "auto" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", borderBottom: "1px solid #1c1c1f" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, color: "#52525b" }}>
                    <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                  <input ref={inputRef} value={query} onChange={(e) => { setQuery(e.target.value); setFocused(0) }} placeholder={placeholder} style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 14, color: "#f4f4f5" }} />
                  <kbd style={{ fontSize: 10, padding: "2px 6px", background: "#18181b", border: "1px solid #27272a", borderRadius: 4, color: "#52525b", fontFamily: "monospace", flexShrink: 0 }}>ESC</kbd>
                </div>
                <div style={{ maxHeight: 320, overflowY: "auto" }}>
                  {filtered.length === 0 ? (
                    <div style={{ padding: "28px 16px", textAlign: "center", fontSize: 13, color: "#3f3f46" }}>No results for "{query}"</div>
                  ) : (
                    <div style={{ padding: 4 }}>
                      {filtered.map((item, i) => (
                        <motion.button
                          key={item.id}
                          type="button"
                          onClick={() => { item.onSelect?.(); setOpen(false) }}
                          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={reduce ? { duration: 0 } : { duration: 0.14, delay: i * 0.025, ease: [0.23, 1, 0.32, 1] }}
                          style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "9px 12px", background: i === focused ? "rgba(255,255,255,0.05)" : "transparent", border: "none", borderRadius: 6, cursor: "pointer", textAlign: "left" }}
                          onMouseEnter={() => setFocused(i)}
                        >
                          {item.icon && <span style={{ color: "#52525b", flexShrink: 0 }}>{item.icon}</span>}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, color: "#f4f4f5" }}>{item.label}</div>
                            {item.description && <div style={{ fontSize: 12, color: "#52525b", marginTop: 1 }}>{item.description}</div>}
                          </div>
                          {item.shortcut && <kbd style={{ fontSize: 10, padding: "2px 6px", background: "#18181b", border: "1px solid #27272a", borderRadius: 4, color: "#52525b", fontFamily: "monospace", flexShrink: 0 }}>{item.shortcut}</kbd>}
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default CommandMenu`

export const navigationRegistry: ComponentMeta[] = [
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    category: "navigation",
    description: "A staggered-entrance breadcrumb trail with configurable chevron, slash, or dot separators. Each item animates in from the left with a cascading delay.",
    tags: ["navigation", "breadcrumb", "stagger", "animation", "framer-motion"],
    props: [
      { name: "items", type: "Array<{ label: string; href?: string; icon?: ReactNode }>", required: true, description: "Breadcrumb items from root to current page" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "separator", type: '"chevron" | "slash" | "dot"', default: '"chevron"', required: false, description: "Separator style between items" },
    ],
    code: BREADCRUMB_CODE,
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "navigation",
    description: "Page number navigation with a shared-layout animated active indicator that slides between numbers. Automatically collapses distant pages with ellipsis.",
    tags: ["navigation", "pagination", "layout-animation", "framer-motion"],
    props: [
      { name: "total", type: "number", required: true, description: "Total number of pages" },
      { name: "page", type: "number", required: true, description: "Current active page (1-indexed)" },
      { name: "onPageChange", type: "(page: number) => void", required: true, description: "Called with the new page number" },
      { name: "siblingCount", type: "number", default: "1", required: false, description: "Pages shown on each side of the current page" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: PAGINATION_CODE,
  },
  {
    slug: "bottom-nav",
    name: "Bottom Nav",
    category: "navigation",
    description: "A mobile-style bottom navigation bar with a shared-layout blob indicator that smoothly slides between active items using spring physics.",
    tags: ["navigation", "mobile", "bottom-nav", "layout-animation", "framer-motion"],
    props: [
      { name: "items", type: "Array<{ id: string; label: string; icon: ReactNode }>", required: true, description: "Navigation items" },
      { name: "defaultActive", type: "string", required: false, description: "Id of the initially active item" },
      { name: "onActiveChange", type: "(id: string) => void", required: false, description: "Called with the new active id" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: BOTTOM_NAV_CODE,
  },
  {
    slug: "nav-menu",
    name: "Nav Menu",
    category: "navigation",
    description: "An animated dropdown menu with staggered item reveal. Items animate in sequentially from the top on open, and the whole panel scales and fades on close.",
    tags: ["navigation", "menu", "dropdown", "stagger", "framer-motion"],
    props: [
      { name: "trigger", type: "ReactNode", required: true, description: "The element that opens the menu on click" },
      { name: "items", type: "Array<{ label: string; href?: string; description?: string; icon?: ReactNode }>", required: true, description: "Menu items" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "align", type: '"left" | "right"', default: '"left"', required: false, description: "Dropdown alignment relative to the trigger" },
    ],
    code: NAV_MENU_CODE,
  },
  {
    slug: "command-menu",
    name: "Command Menu",
    category: "navigation",
    description: "A cmd+k command palette with fuzzy search, arrow-key navigation, and staggered result entrance. Opens via keyboard shortcut or a custom trigger element.",
    tags: ["navigation", "command", "palette", "search", "keyboard", "framer-motion"],
    props: [
      { name: "items", type: "CommandItem[]", required: true, description: "Array of command items with id, label, optional description, icon, shortcut, and onSelect" },
      { name: "placeholder", type: "string", default: '"Search commands..."', required: false, description: "Search input placeholder" },
      { name: "trigger", type: "ReactNode", required: false, description: "Optional element that opens the menu on click" },
      { name: "open", type: "boolean", required: false, description: "Controlled open state" },
      { name: "onOpenChange", type: "(open: boolean) => void", required: false, description: "Called when open state changes" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes on the panel" },
    ],
    code: COMMAND_MENU_CODE,
  },
]
