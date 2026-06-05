"use client"

/**
 * SearchBar
 * An animated expanding search bar with a collapsible width transition.
 *
 * @prop placeholder     - Input placeholder text (default: "Search...")
 * @prop className       - Additional CSS classes for the container
 * @prop onSearch        - Called with the current query string as the user types
 * @prop expandedWidth   - Width in px when expanded (default: 280)
 * @prop collapsedWidth  - Width in px when collapsed (default: 44)
 * @prop autoExpand      - Start in expanded state (default: false)
 */

import { useState, useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface SearchBarProps {
  placeholder?: string
  className?: string
  onSearch?: (query: string) => void
  expandedWidth?: number
  collapsedWidth?: number
  autoExpand?: boolean
}

export function SearchBar({
  placeholder = "Search...",
  className = "",
  onSearch,
  expandedWidth = 280,
  collapsedWidth = 44,
  autoExpand = false,
}: SearchBarProps) {
  const reduce = useReducedMotion()
  const [expanded, setExpanded] = useState(autoExpand)
  const [value, setValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  function handleIconClick() {
    if (!expanded) {
      setExpanded(true)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }

  function handleBlur() {
    if (!autoExpand && value === "") {
      setExpanded(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value)
    onSearch?.(e.target.value)
  }

  function handleClear() {
    setValue("")
    onSearch?.("")
    inputRef.current?.focus()
  }

  const targetWidth = reduce
    ? (expanded ? expandedWidth : collapsedWidth)
    : undefined

  return (
    <motion.div
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "#18181b",
        border: "1px solid #3f3f46",
        borderRadius: "22px",
        padding: "0 12px",
        height: "44px",
        overflow: "hidden",
        width: reduce ? targetWidth : undefined,
      }}
      animate={{ width: reduce ? undefined : (expanded ? expandedWidth : collapsedWidth) }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: 0.3, ease: [0.23, 1, 0.32, 1] }
      }
    >
      {/* Search icon */}
      <div
        style={{ flexShrink: 0, cursor: expanded ? "default" : "pointer", color: "#71717a" }}
        onClick={handleIconClick}
        aria-label="Search"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="6.5" cy="6.5" r="5" />
          <line x1="10.5" y1="10.5" x2="14" y2="14" />
        </svg>
      </div>

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        onBlur={handleBlur}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          fontSize: "14px",
          color: "#ffffff",
          opacity: expanded ? 1 : 0,
          pointerEvents: expanded ? "auto" : "none",
          minWidth: 0,
          transition: "opacity 0.15s",
        }}
      />

      {/* Clear button */}
      {value && expanded && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          onClick={handleClear}
          style={{
            flexShrink: 0,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#71717a",
            padding: 0,
            display: "flex",
            alignItems: "center",
          }}
          aria-label="Clear search"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <line x1="2" y1="2" x2="12" y2="12" />
            <line x1="12" y1="2" x2="2" y2="12" />
          </svg>
        </motion.button>
      )}
    </motion.div>
  )
}

export default SearchBar
