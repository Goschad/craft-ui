"use client"

/**
 * Select
 * A custom dropdown with staggered option reveal and smooth open/close animation.
 *
 * @prop options      - Array of { value, label } option objects
 * @prop value        - Controlled selected value
 * @prop onChange     - Called with the new value when an option is selected
 * @prop placeholder  - Placeholder shown when nothing is selected (default: "Select an option")
 * @prop label        - Label displayed above the trigger button
 * @prop className    - Additional CSS classes
 * @prop disabled     - Whether the select is disabled
 */

import { useState, useRef, useEffect } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps {
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  label?: string
  className?: string
  disabled?: boolean
}

export function Select({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  className = "",
  disabled = false,
}: SelectProps) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [localValue, setLocalValue] = useState<string | undefined>()
  const isControlled = value !== undefined
  const current = isControlled ? value : localValue
  const selected = options.find((o) => o.value === current)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function select(option: SelectOption) {
    if (!isControlled) setLocalValue(option.value)
    onChange?.(option.value)
    setOpen(false)
  }

  return (
    <div className={className} ref={containerRef} style={{ position: "relative" }}>
      {label && (
        <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#a1a1aa", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <motion.button
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        whileTap={reduce ? {} : { scale: 0.99 }}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 12px",
          background: "#09090b",
          border: `1px solid ${open ? "#52525b" : "#27272a"}`,
          borderRadius: 8,
          fontSize: 14,
          color: selected ? "#f4f4f5" : "#52525b",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.4 : 1,
          transition: "border-color 0.15s",
          textAlign: "left",
        }}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{ flexShrink: 0, color: "#52525b" }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={reduce ? { duration: 0 } : { duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: "absolute",
              top: "calc(100% + 4px)",
              left: 0,
              right: 0,
              background: "#0c0c0e",
              border: "1px solid #1c1c1f",
              borderRadius: 10,
              overflow: "hidden",
              zIndex: 50,
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              padding: 4,
            }}
          >
            {options.map((option, i) => (
              <motion.button
                key={option.value}
                type="button"
                onClick={() => select(option)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.14, delay: i * 0.03, ease: [0.23, 1, 0.32, 1] }
                }
                whileHover={reduce ? {} : { backgroundColor: "rgba(255,255,255,0.05)" }}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  textAlign: "left",
                  background: option.value === current ? "rgba(255,255,255,0.07)" : "transparent",
                  border: "none",
                  borderRadius: 6,
                  fontSize: 14,
                  color: option.value === current ? "#f4f4f5" : "#a1a1aa",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                {option.label}
                {option.value === current && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Select
