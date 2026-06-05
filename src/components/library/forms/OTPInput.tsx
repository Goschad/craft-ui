"use client"

/**
 * OTPInput
 * A one-time password input with individual character boxes, paste support, and staggered entrance animation.
 *
 * @prop length          - Number of OTP digits (default: 6)
 * @prop onComplete      - Called with the full OTP string when all digits are filled
 * @prop className       - Additional CSS classes for the container
 * @prop inputClassName  - Additional CSS classes for each input box
 * @prop autoFocus       - Focus the first input on mount (default: true)
 */

import { useState, useRef, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface OTPInputProps {
  length?: number
  onComplete?: (value: string) => void
  className?: string
  inputClassName?: string
  autoFocus?: boolean
}

export function OTPInput({
  length = 6,
  onComplete,
  className = "",
  inputClassName = "",
  autoFocus = true,
}: OTPInputProps) {
  const reduce = useReducedMotion()
  const [values, setValues] = useState<string[]>(Array(length).fill(""))
  const refs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (autoFocus) {
      refs.current[0]?.focus()
    }
  }, [autoFocus])

  function handleChange(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const digit = e.target.value.replace(/\D/g, "").slice(-1)
    const next = [...values]
    next[i] = digit
    setValues(next)
    if (digit && i < length - 1) {
      refs.current[i + 1]?.focus()
    }
    if (next.every((v) => v !== "")) {
      onComplete?.(next.join(""))
    }
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !values[i] && i > 0) {
      const next = [...values]
      next[i - 1] = ""
      setValues(next)
      refs.current[i - 1]?.focus()
    }
  }

  function handlePaste(i: number, e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length - i)
    if (!pasted) return
    const next = [...values]
    for (let j = 0; j < pasted.length; j++) {
      next[i + j] = pasted[j]
    }
    setValues(next)
    const focusIdx = Math.min(i + pasted.length, length - 1)
    refs.current[focusIdx]?.focus()
    if (next.every((v) => v !== "")) {
      onComplete?.(next.join(""))
    }
  }

  return (
    <div
      className={className}
      style={{ display: "flex", gap: "8px" }}
    >
      {Array.from({ length }).map((_, i) => (
        <motion.div
          key={i}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.25, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }
          }
        >
          <motion.input
            ref={(el) => { refs.current[i] = el }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={values[i]}
            className={inputClassName}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={(e) => handlePaste(i, e)}
            animate={values[i] ? { scale: [1, 1.08, 1] } : { scale: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{
              width: "44px",
              height: "52px",
              textAlign: "center",
              fontSize: "20px",
              fontWeight: 600,
              background: "#18181b",
              border: "1px solid " + (values[i] ? "#a1a1aa" : "#3f3f46"),
              borderRadius: "8px",
              color: "#ffffff",
              outline: "none",
              caretColor: "transparent",
              transition: "border-color 0.15s",
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}

export default OTPInput
