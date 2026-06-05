"use client"

/**
 * Textarea
 * An auto-resizing textarea with animated focus border and optional character count.
 *
 * @prop label        - Label text above the textarea
 * @prop placeholder  - Placeholder text
 * @prop value        - Controlled value
 * @prop onChange     - Controlled change handler
 * @prop className    - Additional CSS classes
 * @prop error        - Error message shown below
 * @prop maxLength    - Maximum character count; shows counter when provided
 * @prop rows         - Initial visible row count (default: 3)
 * @prop autoResize   - Grow to fit content (default: true)
 */

import { useState, useRef, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface TextareaProps {
  label?: string
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  error?: string
  maxLength?: number
  rows?: number
  autoResize?: boolean
}

export function Textarea({
  label,
  placeholder,
  value,
  onChange,
  className = "",
  error,
  maxLength,
  rows = 3,
  autoResize = true,
}: TextareaProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState("")
  const [focused, setFocused] = useState(false)
  const ref = useRef<HTMLTextAreaElement>(null)
  const isControlled = value !== undefined
  const current = isControlled ? value : localValue

  function resize() {
    if (!autoResize || !ref.current) return
    ref.current.style.height = "auto"
    ref.current.style.height = ref.current.scrollHeight + "px"
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { resize() }, [current])

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    if (!isControlled) setLocalValue(e.target.value)
    onChange?.(e.target.value)
  }

  const borderColor = error ? "#ef4444" : focused ? "#52525b" : "#1c1c1f"

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 500, color: "#a1a1aa" }}>{label}</label>
      )}
      <motion.div
        animate={{ borderColor }}
        transition={reduce ? { duration: 0 } : { duration: 0.15 }}
        style={{
          position: "relative",
          background: "#09090b",
          border: "1px solid",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <textarea
          ref={ref}
          rows={rows}
          value={current}
          placeholder={placeholder}
          maxLength={maxLength}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            outline: "none",
            resize: "none",
            padding: "10px 12px",
            fontSize: 14,
            color: "#f4f4f5",
            lineHeight: 1.6,
            minHeight: rows * 24,
            boxSizing: "border-box",
            display: "block",
          }}
        />
        {maxLength && (
          <div style={{ padding: "0 12px 8px", textAlign: "right" }}>
            <span style={{
              fontSize: 11,
              color: current.length >= maxLength * 0.9 ? "#eab308" : "#3f3f46",
              transition: "color 0.2s",
            }}>
              {current.length}/{maxLength}
            </span>
          </div>
        )}
      </motion.div>
      {error && (
        <p style={{ fontSize: 12, color: "#ef4444", margin: 0 }}>{error}</p>
      )}
    </div>
  )
}

export default Textarea
