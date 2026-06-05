"use client"

/**
 * FloatingInput
 * A text input with a floating label that animates above the field on focus or when filled.
 *
 * @prop label      - The floating label text
 * @prop id         - Input element id
 * @prop type       - Input type (default: "text")
 * @prop className  - Additional CSS classes for the container
 * @prop value      - Controlled value
 * @prop onChange   - Controlled change handler
 * @prop error      - Error message shown below the input
 * @prop required   - Whether the field is required (default: false)
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface FloatingInputProps {
  label: string
  id?: string
  type?: string
  className?: string
  value?: string
  onChange?: (value: string) => void
  error?: string
  required?: boolean
}

export function FloatingInput({
  label,
  id,
  type = "text",
  className = "",
  value,
  onChange,
  error,
  required = false,
}: FloatingInputProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const isControlled = value !== undefined
  const currentValue = isControlled ? value : localValue
  const hasValue = currentValue.length > 0
  const isLifted = isFocused || hasValue

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setLocalValue(e.target.value)
    onChange?.(e.target.value)
  }

  return (
    <div
      className={className}
      style={{ position: "relative", marginTop: "24px" }}
    >
      <motion.label
        htmlFor={id}
        style={{
          position: "absolute",
          left: 0,
          top: "12px",
          originX: 0,
          originY: 0,
          pointerEvents: "none",
          fontSize: "14px",
        }}
        animate={{
          y: isLifted ? -24 : 0,
          scale: isLifted ? 0.82 : 1,
          color: isFocused ? "#a1a1aa" : "#52525b",
        }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
        }
      >
        {label}
        {required && " *"}
      </motion.label>

      <input
        id={id}
        type={type}
        value={currentValue}
        required={required}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          width: "100%",
          background: "transparent",
          border: "none",
          borderBottom: "1px solid " + (isFocused ? "#a1a1aa" : "#3f3f46"),
          outline: "none",
          padding: "8px 0",
          fontSize: "14px",
          color: "#ffffff",
          transition: "border-color 0.2s",
        }}
      />

      {error && (
        <p
          style={{
            marginTop: "4px",
            fontSize: "12px",
            color: "#f87171",
          }}
        >
          {error}
        </p>
      )}
    </div>
  )
}

export default FloatingInput
