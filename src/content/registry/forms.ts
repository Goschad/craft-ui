import type { ComponentMeta } from "@/types/component"

const FLOATING_INPUT_CODE = `"use client"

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

export default FloatingInput`

const ANIMATED_CHECKBOX_CODE = `"use client"

/**
 * AnimatedCheckbox
 * An SVG checkbox with an animated checkmark path draw-on effect.
 *
 * @prop checked    - Controlled checked state
 * @prop onChange   - Change handler
 * @prop label      - Optional label text rendered beside the checkbox
 * @prop className  - Additional CSS classes for the container
 * @prop size       - Checkbox size in px (default: 20)
 * @prop color      - Checkmark and fill accent color (default: "#22c55e")
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface AnimatedCheckboxProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  label?: string
  className?: string
  size?: number
  color?: string
}

export function AnimatedCheckbox({
  checked,
  onChange,
  label,
  className = "",
  size = 20,
  color = "#22c55e",
}: AnimatedCheckboxProps) {
  const reduce = useReducedMotion()
  const [isChecked, setIsChecked] = useState(checked ?? false)

  const controlled = checked !== undefined
  const active = controlled ? checked : isChecked

  function handleClick() {
    const next = !active
    if (!controlled) setIsChecked(next)
    onChange?.(next)
  }

  const r = 3
  const strokeW = 1.5
  const pathD = "M " + (size * 0.2) + " " + (size * 0.5) + " L " + (size * 0.42) + " " + (size * 0.7) + " L " + (size * 0.8) + " " + (size * 0.3)

  return (
    <div
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
      onClick={handleClick}
      role="checkbox"
      aria-checked={active}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); handleClick() } }}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox={"0 0 " + size + " " + size}
        whileTap={{ scale: reduce ? 1 : 0.92 }}
        transition={{ duration: 0.15 }}
        style={{ flexShrink: 0, overflow: "visible" }}
      >
        <motion.rect
          x={strokeW / 2}
          y={strokeW / 2}
          width={size - strokeW}
          height={size - strokeW}
          rx={r}
          ry={r}
          strokeWidth={strokeW}
          animate={{
            fill: active ? color + "20" : "transparent",
            stroke: active ? color : "#52525b",
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        />
        <motion.path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth={strokeW + 0.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: active ? 1 : 0,
            opacity: active ? 1 : 0,
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        />
      </motion.svg>

      {label && (
        <span style={{ fontSize: "14px", color: "#d4d4d8", userSelect: "none" }}>
          {label}
        </span>
      )}
    </div>
  )
}

export default AnimatedCheckbox`

const OTP_INPUT_CODE = `"use client"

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
    const digit = e.target.value.replace(/\\D/g, "").slice(-1)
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
    const pasted = e.clipboardData.getData("text").replace(/\\D/g, "").slice(0, length - i)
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

export default OTPInput`

const SEARCH_BAR_CODE = `"use client"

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

export default SearchBar`

export const formsRegistry: ComponentMeta[] = [
  {
    slug: "floating-input",
    name: "Floating Input",
    category: "forms",
    description:
      "A text input with an animated floating label that lifts above the field on focus or when the input has a value.",
    tags: ["form", "input", "label", "animation", "floating", "framer-motion"],
    props: [
      {
        name: "label",
        type: "string",
        required: true,
        description: "The floating label text",
      },
      {
        name: "id",
        type: "string",
        required: false,
        description: "Input element id",
      },
      {
        name: "type",
        type: "string",
        default: '"text"',
        required: false,
        description: "Input type attribute",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "value",
        type: "string",
        required: false,
        description: "Controlled value",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        required: false,
        description: "Controlled change handler",
      },
      {
        name: "error",
        type: "string",
        required: false,
        description: "Error message displayed below the input",
      },
      {
        name: "required",
        type: "boolean",
        default: "false",
        required: false,
        description: "Marks the field as required and appends * to the label",
      },
    ],
    code: FLOATING_INPUT_CODE,
  },
  {
    slug: "animated-checkbox",
    name: "Animated Checkbox",
    category: "forms",
    description:
      "An SVG checkbox with a smooth checkmark path draw-on animation and a fill transition on the box.",
    tags: ["form", "checkbox", "svg", "animation", "framer-motion"],
    props: [
      {
        name: "checked",
        type: "boolean",
        required: false,
        description: "Controlled checked state",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        required: false,
        description: "Called with the new checked state on toggle",
      },
      {
        name: "label",
        type: "string",
        required: false,
        description: "Optional label text rendered beside the checkbox",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "size",
        type: "number",
        default: "20",
        required: false,
        description: "Checkbox size in px",
      },
      {
        name: "color",
        type: "string",
        default: '"#22c55e"',
        required: false,
        description: "Checkmark stroke and fill accent color",
      },
    ],
    code: ANIMATED_CHECKBOX_CODE,
  },
  {
    slug: "otp-input",
    name: "OTP Input",
    category: "forms",
    description:
      "A one-time password input with individual character boxes, keyboard navigation, paste support, and staggered entrance animation.",
    tags: ["form", "otp", "input", "animation", "stagger", "framer-motion"],
    props: [
      {
        name: "length",
        type: "number",
        default: "6",
        required: false,
        description: "Number of OTP character boxes",
      },
      {
        name: "onComplete",
        type: "(value: string) => void",
        required: false,
        description: "Called with the joined OTP string when all boxes are filled",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "inputClassName",
        type: "string",
        required: false,
        description: "Additional CSS classes applied to each input box",
      },
      {
        name: "autoFocus",
        type: "boolean",
        default: "true",
        required: false,
        description: "Focus the first input on mount",
      },
    ],
    code: OTP_INPUT_CODE,
  },
  {
    slug: "search-bar",
    name: "Search Bar",
    category: "forms",
    description:
      "An animated expanding search bar that collapses to an icon and expands on click with a smooth width transition.",
    tags: ["form", "search", "animation", "expand", "framer-motion"],
    props: [
      {
        name: "placeholder",
        type: "string",
        default: '"Search..."',
        required: false,
        description: "Input placeholder text",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "onSearch",
        type: "(query: string) => void",
        required: false,
        description: "Called with the current query as the user types",
      },
      {
        name: "expandedWidth",
        type: "number",
        default: "280",
        required: false,
        description: "Container width in px when expanded",
      },
      {
        name: "collapsedWidth",
        type: "number",
        default: "44",
        required: false,
        description: "Container width in px when collapsed",
      },
      {
        name: "autoExpand",
        type: "boolean",
        default: "false",
        required: false,
        description: "Start in the expanded state and never auto-collapse",
      },
    ],
    code: SEARCH_BAR_CODE,
  },
]
