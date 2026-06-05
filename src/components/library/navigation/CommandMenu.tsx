"use client"

/**
 * CommandMenu
 * A cmd+k command palette with fuzzy search, staggered results, and keyboard navigation.
 *
 * @prop items        - Array of command items
 * @prop placeholder  - Search input placeholder
 * @prop trigger      - Optional element that opens the menu on click
 * @prop open         - Controlled open state
 * @prop onOpenChange - Called when open state changes
 * @prop className    - Additional CSS classes on the panel
 */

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
  group?: string
}

export interface CommandMenuProps {
  items: CommandItem[]
  placeholder?: string
  trigger?: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

export function CommandMenu({
  items,
  placeholder = "Search commands...",
  trigger,
  open: controlledOpen,
  onOpenChange,
  className = "",
}: CommandMenuProps) {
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
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        if (!isControlled) setLocalOpen(true)
        onOpenChange?.(true)
      }
      if (e.key === "Escape" && open) {
        if (!isControlled) setLocalOpen(false)
        onOpenChange?.(false)
      }
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, isControlled])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), reduce ? 0 : 60)
      setQuery("")
      setFocused(0)
    }
  }, [open, reduce])

  const filtered = query.trim()
    ? items.filter((i) =>
        i.label.toLowerCase().includes(query.toLowerCase()) ||
        i.description?.toLowerCase().includes(query.toLowerCase())
      )
    : items

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setFocused((f) => Math.min(f + 1, filtered.length - 1)) }
    if (e.key === "ArrowUp") { e.preventDefault(); setFocused((f) => Math.max(f - 1, 0)) }
    if (e.key === "Enter" && filtered[focused]) {
      filtered[focused].onSelect?.()
      setOpen(false)
    }
  }

  return (
    <>
      {trigger && (
        <div onClick={() => setOpen(true)} style={{ cursor: "pointer" }}>
          {trigger}
        </div>
      )}

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="cmd-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.15 }}
              onClick={() => setOpen(false)}
              style={{
                position: "fixed", inset: 0,
                background: "rgba(0,0,0,0.72)",
                backdropFilter: "blur(6px)",
                zIndex: 100,
              }}
            />
            <div
              style={{
                position: "fixed", inset: 0, zIndex: 101,
                display: "flex", alignItems: "flex-start", justifyContent: "center",
                paddingTop: "18vh",
                pointerEvents: "none",
              }}
            >
              <motion.div
                key="cmd-panel"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -10 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 38 }}
                className={className}
                onKeyDown={handleKeyDown}
                style={{
                  width: "100%", maxWidth: 540,
                  background: "#0c0c0e",
                  border: "1px solid #1c1c1f",
                  borderRadius: 12,
                  overflow: "hidden",
                  boxShadow: "0 24px 64px rgba(0,0,0,0.8)",
                  pointerEvents: "auto",
                }}
              >
                <div
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "14px 16px",
                    borderBottom: "1px solid #1c1c1f",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, color: "#52525b" }}>
                    <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setFocused(0) }}
                    placeholder={placeholder}
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      fontSize: 14,
                      color: "#f4f4f5",
                    }}
                  />
                  <kbd style={{
                    fontSize: 10,
                    padding: "2px 6px",
                    background: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: 4,
                    color: "#52525b",
                    fontFamily: "monospace",
                    flexShrink: 0,
                  }}>
                    ESC
                  </kbd>
                </div>

                <div style={{ maxHeight: 320, overflowY: "auto" }}>
                  {filtered.length === 0 ? (
                    <div style={{ padding: "28px 16px", textAlign: "center", fontSize: 13, color: "#3f3f46" }}>
                      No results for &quot;{query}&quot;
                    </div>
                  ) : (
                    <div style={{ padding: 4 }}>
                      {filtered.map((item, i) => (
                        <motion.button
                          key={item.id}
                          type="button"
                          onClick={() => { item.onSelect?.(); setOpen(false) }}
                          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { duration: 0.14, delay: i * 0.025, ease: [0.23, 1, 0.32, 1] }
                          }
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "9px 12px",
                            background: i === focused ? "rgba(255,255,255,0.05)" : "transparent",
                            border: "none",
                            borderRadius: 6,
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                          onMouseEnter={() => setFocused(i)}
                        >
                          {item.icon && (
                            <span style={{ color: "#52525b", flexShrink: 0 }}>{item.icon}</span>
                          )}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, color: "#f4f4f5" }}>{item.label}</div>
                            {item.description && (
                              <div style={{ fontSize: 12, color: "#52525b", marginTop: 1 }}>{item.description}</div>
                            )}
                          </div>
                          {item.shortcut && (
                            <kbd style={{
                              fontSize: 10,
                              padding: "2px 6px",
                              background: "#18181b",
                              border: "1px solid #27272a",
                              borderRadius: 4,
                              color: "#52525b",
                              fontFamily: "monospace",
                              flexShrink: 0,
                            }}>
                              {item.shortcut}
                            </kbd>
                          )}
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

export default CommandMenu
