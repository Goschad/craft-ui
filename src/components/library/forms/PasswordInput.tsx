"use client"

/**
 * PasswordInput
 * A password field with an animated show/hide toggle that swaps icons with a crossfade.
 *
 * @prop label       - Field label (default: "Password")
 * @prop id          - Input id
 * @prop value       - Controlled value
 * @prop onChange    - Controlled change handler
 * @prop className   - Additional CSS classes
 * @prop error       - Error message shown below
 * @prop placeholder - Input placeholder
 */

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface PasswordInputProps {
  label?: string
  id?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  error?: string
  placeholder?: string
}

export function PasswordInput({
  label = "Password",
  id,
  value,
  onChange,
  className = "",
  error,
  placeholder = "",
}: PasswordInputProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState("")
  const [show, setShow] = useState(false)
  const [focused, setFocused] = useState(false)

  const isControlled = value !== undefined
  const current = isControlled ? value : localValue

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setLocalValue(e.target.value)
    onChange?.(e.target.value)
  }

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 13, fontWeight: 500, color: "#a1a1aa" }}>
          {label}
        </label>
      )}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          background: "#09090b",
          border: `1px solid ${error ? "#ef4444" : focused ? "#71717a" : "#27272a"}`,
          borderRadius: 8,
          transition: "border-color 0.15s",
        }}
      >
        <input
          id={id}
          type={show ? "text" : "password"}
          value={current}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            padding: "10px 12px",
            fontSize: 14,
            color: "#f4f4f5",
          }}
        />
        <motion.button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          whileTap={reduce ? {} : { scale: 0.88 }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#71717a",
            padding: "0 12px",
            display: "flex",
            alignItems: "center",
            height: "100%",
            flexShrink: 0,
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {show ? (
              <motion.svg
                key="hide"
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                initial={reduce ? {} : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? {} : { opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              >
                <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
                <line x1="2" y1="14" x2="14" y2="2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </motion.svg>
            ) : (
              <motion.svg
                key="show"
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                initial={reduce ? {} : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? {} : { opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              >
                <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      {error && (
        <motion.p
          initial={reduce ? {} : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{ fontSize: 12, color: "#ef4444", margin: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

export default PasswordInput
